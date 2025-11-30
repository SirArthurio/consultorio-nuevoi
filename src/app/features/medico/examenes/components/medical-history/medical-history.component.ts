import { Component, effect, inject, signal } from '@angular/core';
import { medicalOrderCategory } from './const/medicalOrder-categorias.const';
import { MedicalOrderCategory } from './models/medicalOrder-category.type';
import { PacienteStore } from 'src/app/features/shared/store/paciente.store';
import { EvolutionOrderStore } from '../../../evolutionOrder/store/evolutionOrder.Store';
import { MedicalHistoryStore } from '../../store/medicalHistoryStore.store';
import { MedicalOrderStore } from '../../../medicalOrders/store/medicalOrder.store';
import {
  DTOReceivePatient,
  MedicalOrderExamination,
  MinimalEvolutionRecords,
} from '@core/shared/types';

@Component({
  selector: 'app-medical-history',
  imports: [],
  templateUrl: './medical-history.component.html',
  styleUrl: './medical-history.component.scss',
})
export class MedicalHistoryComponent {
  //signals
  private pacienteStore = inject(PacienteStore);
  private evolutionOrderStore = inject(EvolutionOrderStore);
  private medicalHistoryStore = inject(MedicalHistoryStore);
  private medicalOrderStore = inject(MedicalOrderStore);
  isloading = signal<boolean>(false);
  //
  paciente$: DTOReceivePatient | null = null;
  recienteOrderId: number | null = null;
  actualEvolutionId = signal<number | null>(null);
  minimalEvolutions = signal<MinimalEvolutionRecords[] | null>(null);
  evolution$: DTOEvolutionRecordReceive | null = null;
  medicalOrder: MedicalOrder | null = null;

  selectedId: number | null = null;
  isOpen = false;
  noShow = false;
  bandera = false;
  evolutionActual!: DTOEvolutionRecordReceive;

  categorizedOrders: CategorizedMedicalOrders = {
    treatments: [],
    prescriptions: [],
    examinations: [],
  };
  unionEvoMedical = inject(UnionEvolutionMedicalService);

  orderCategories: MedicalOrderCategory[] = medicalOrderCategory;

  constructor() {}
  get idEvolution() {
    return this.evolutionOrderStore.idEvolution();
  }
  get isNuevo() {
    return this.evolutionOrderStore.esNuevo();
  }
  get creatingEvo() {
    return this.evolutionOrderStore.evolution();
  }
  get MOExaminationTemp() {
    return this.medicalOrderStore.medicalOrderExaminacion();
  }
  get MOTreatmentTemp() {
    return this.medicalOrderStore.medicalOrderTratamiento();
  }
  get MOPrescriptionTemp() {
    return this.medicalOrderStore.medicalOrderPrescripcion();
  }
  ngOnDestroy(): void {
    this.categorizedOrders;
    this.CambiarIsNuevo(false);
  }

  objectToArray(obj: any): { key: string; value: any }[] {
    return obj ? Object.keys(obj).map((key) => ({ key, value: obj[key] })) : [];
  }

  ngOnInit() {
    this.CambiarIsNuevo(false);
    this.cargarMedicalOrders();
  }
  CancelarCreacion() {
    this.isCreated(),
      this.unionEvoMedical.eliminarValoresMedicalOrders(this.paciente$?.id!);
  }
  loadPacientes = effect(() => {
    const data = this.pacienteStore.paciente();
    if (data) {
      this.getHistory(data);
    }
  });

  cargarEvolutionOrder = effect(() => {
    const data = this.evolutionOrderStore.evolution();
    if (data) {
      this.actualEvolutionId.set(data.id!);
      this.EvolutionOrderSeleccionada(data.id!);
    }
    this.evolutionOrderStore.evolution$.subscribe((data) => {
      if (
        data &&
        data.id !== undefined &&
        data.id !== this.selectedId &&
        !this.bandera
      ) {
        this.actualEvolutionId = data.id;
        this.EvolutionOrderSeleccionada(data.id);
      }
    });
  });
  cargarMedicalOrders() {
    this.subscriptions.add(
      this.medicalOrderStore.ordenes$.subscribe((data) => {
        this.orden$ = data;
        this.categorizeOrders(data);
        this.cdRef.detectChanges;
      })
    );
  }

  initData = effect(() => {
    const data = this.medicalHistoryStore.historiaPerinatal();
    if (data) {
      this.minimalEvolutions.set(data.minimalEvolutionRecords);

      const evolutions = data?.minimalEvolutionRecords;
      if (evolutions && evolutions.length > 0) {
        this.recienteOrderId = evolutions[evolutions.length - 1].id;
      } else {
        this.recienteOrderId = null;
      }
    }
  });

  async getHistory(paciente: DTOReceivePatient) {
    try {
      this.isloading.set(true);
      this.categorizeOrders([]);
      const data = await this.medicalHistoryStore.getMedicalhistoryWithDocument(
        paciente.documentNumber
      );
      if (data) {
        this.medicalHistoryStore.setHistoriaPerinatal(data.data);
        this.getMedicalOrder(data.data.medicalHistoryProperties.id);
      }
    } catch (error) {
    } finally {
      this.isloading.set(false);
    }
  }
  CambiarEvolution(id: number) {
    console.log('evolution id: ', id);
    this.evolutionOrderStore.setNuevo(false);
    this.EvolutionOrderSeleccionada(id);
  }
  CambiarIsNuevo(valor: boolean) {
    this.evolutionOrderStore.setNuevo(valor);
  }

  async EvolutionOrderSeleccionada(id: number) {
    try {
      const data = await this.evolutionOrderStore.getEvolutionOrderByiD(id);
      if (data) {
        this.evolutionActual = data;
        this.getMedicalOrder(data.data.id!);
      }
    } catch (error) {
      throw error;
    }
  }

  convertirFecha(fecha: Date) {
    const date = new Date(fecha);
    return date.toLocaleDateString();
  }

  async getMedicalOrder(id: number) {
    try {
      const data = await this.medicalOrderStore.(id);
      if (data) {
        this.medicalOrderStore.setMedicalOrder(data.data);
      }
    } catch (error) {
      throw error;
    }
    this.subscriptions.add(
      this.medicalOrderStore.getOrdenesByEvolution(id).subscribe({
        next: (response) => {
          this.medicalOrderStore.setOrdenes(response);

          this.cdRef.detectChanges;
        },
        error: (error) => {
          console.error('Error al obtener órdenes:', error);
          this.cdRef.detectChanges;
        },
      })
    );
  }

  categorizeOrders(orders: MedicalOrder[] | null) {
    if (!orders) {
      this.resetCategories();
      return;
    }

    // Reset categories
    this.categorizedOrders = {
      treatments: [],
      prescriptions: [],
      examinations: [],
    };
    orders.forEach((order) => {
      switch (order.typeMedicalOrder) {
        case 'medical_order_treatment':
          this.categorizedOrders.treatments.push(order);
          break;
        case 'medical_order_prescription':
          this.categorizedOrders.prescriptions.push(order);
          break;
        case 'medical_order_examination':
          this.categorizedOrders.examinations.push(order);
          break;
      }
    });

    this.orderCategories[0].orders = this.categorizedOrders.treatments;
    this.orderCategories[1].orders = this.categorizedOrders.prescriptions;
    this.orderCategories[2].orders = this.categorizedOrders.examinations;
  }

  resetCategories() {
    this.categorizedOrders = {
      treatments: [],
      prescriptions: [],
      examinations: [],
    };
    this.orderCategories.forEach((category) => {
      category.orders = [];
    });
  }

  getTotalOrdersCount(): number {
    return (
      this.categorizedOrders.treatments.length +
      this.categorizedOrders.prescriptions.length +
      this.categorizedOrders.examinations.length
    );
  }

  downloadPdfEvo() {
    if (this.selectedId) {
      const identifificador = parseInt(this.selectedId.toString());
      this.pdfService.descargarEvoPDF(identifificador);
    }
  }
  downloadPdf(type: string, id: string) {
    const tipo = this.getOrderTypeLabel(type);
    console.log('id pdf:', id);

    const identifificador = parseInt(id.toString());
    this.pdfService.descargarPDF(tipo, identifificador);
  }

  openPdfViewer(type: string, id: string) {
    const tipo = this.getOrderTypeLabel(type);
    console.log('id pdf:', id);
    const identifificador = parseInt(id.toString());

    this.pdfService.abrirPdf(tipo, identifificador);
  }
  openEvoPdfViewer() {
    if (this.selectedId) {
      const identifificador = parseInt(this.selectedId.toString());

      this.pdfService.abrirEvoPdf(identifificador);
    }
  }
  getOrderTypeLabel(type: string): string {
    switch (type) {
      case 'medical_order_treatment':
        return 'medical-order-treatment';
      case 'medical_order_prescription':
        return 'medical-order-prescription';
      case 'medical_order_examination':
        return 'medical-order-examination';
      default:
        return 'Orden';
    }
  }

  OpcionesExamen(id: number | string) {
    console.log('primer id:', id);
    const dialogRef = this.dialog.open(MenuMOExaminationComponent, {
      autoFocus: false,
      data: { id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('El modal se cerró');
    });
  }
  nuevoRegistroMedico() {
    Swal.fire({
      title: 'Selecciona una opcion',
      text: 'Como desea Crear el Registro medico? ',
      showCancelButton: true,
      showDenyButton: true,

      confirmButtonText: 'Nuevo (en blanco)',
      denyButtonText: `Apartir del Mas reciente`,
      icon: 'info',
    }).then((result) => {
      if (result.isConfirmed) {
        this.CrearEvoNuevo();
        this.resetCategories();
      } else if (result.isDenied && this.actualEvolutionId) {
        this.CrearEvoNuevoApartirViejo();
        this.resetCategories();
      }
    });
  }
  isCreated() {
    this.CambiarIsNuevo(false);
    this.EliminarRegsitroLocal();
  }
  enviarNuevo(data: DTOEvolutionRecordReceive) {
    this.categorizeOrders(null);
    this.evolutionOrderStore.setEvolution(data);
    this.CambiarIsNuevo(true);
    this.selectedId = null;
  }
  CrearEvoNuevoApartirViejo() {
    this.categorizedOrders;
    this.EliminarRegsitroLocal();
    this.nuevoEvolutionOrder.nuevoEvolutionOrder();
    this.evoHistoryStore.updateHistoria(this.evolutionActual);
    this.selectedId = null;
  }
  CrearEvoNuevo() {
    this.categorizedOrders;
    this.EliminarRegsitroLocal();
    this.nuevoEvolutionOrder.nuevoEvolutionOrder();
    this.selectedId = null;
  }

  EliminarRegsitroLocal() {
    this.evoHistoryStore.deleteEvolution();
  }
  enviarTempMOE(MOExaminationTemp: MedicalOrderExamination, id: string) {
    this.medicalOrderStore.setMedcialOrderExaminacion(MOExaminationTemp);
    this.storeMOE.setID(id.toString());
    this.medicalOrderStore.selectOrder('examen');
  }
  enviarTempMOT(MOTreatmentTemp: MedicalOrderTreatment, id: string) {
    this.storeMOT.setMOTtreatment(MOTreatmentTemp);
    this.storeMOT.setID(id.toString());
    this.medicalOrderStore.setMedcialOrderTratamiento('tratamiento');
  }
  trackByOrderId(index: number, order: MedicalOrder): number {
    return parseInt(order.id!.toString());
  }
  enviarTempMOP(MOPrescriptionTemp: MedicalOrderPrescription, id: string) {
    this.storeMOP.setID(id);
    this.storeMOP.setMOPtemp(MOPrescriptionTemp);
    this.medicalOrderStore.setMedcialOrderPrescripcion('prescripcion');
  }
}
