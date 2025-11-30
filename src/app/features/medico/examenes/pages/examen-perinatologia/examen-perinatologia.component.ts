import { Component, effect, inject, signal } from '@angular/core';
import { PacienteStore } from 'src/app/features/shared/store/paciente.store';
import { EvolutionOrderStore } from '../../../evolutionOrder/store/evolutionOrder.Store';
import { MedicalHistoryStore } from '../../store/medicalHistoryStore.store';
import { MedicalOrderStore } from '../../../medicalOrders/store/medicalOrder.store';
import {
  DTOEvolutionRecordReceive,
  DTOReceivePatient,
  EvolutionRecord,
  MedicalOrder,
  MedicalOrderExamination,
  MedicalOrderPrescription,
  MedicalOrderTreatment,
  MinimalEvolutionRecords,
} from '@core/shared/types';
import { medicalOrderCategory } from '../../components/medical-history/const/medicalOrder-categorias.const';
import { UnionEvolutionMedicalService } from '../../service/union-evolution-medical.service';
import { MedicalOrderPrescriptionStore } from '../../../medicalOrders/medicalOrder-Prescripcion/store/medicalOrder-prescipcion.store';
import { MedicalOrderTratamientoStore } from '../../../medicalOrders/medicalOrder-Tratamiento/store/medicalOrder-tratamiento.store';
import { MedicalOrderExaminationStore } from '../../../medicalOrders/medicalOrder-Examinacion/store/medicalOrder-examination.store';
import { ProgressSpinner } from 'primeng/progressspinner';
import { Button } from 'primeng/button';
import { GeneradorPDFService } from '@core/shared/service/generador-pdf.service';
import { CommonModule } from '@angular/common';
import { Dialog } from 'primeng/dialog';
import { Tag } from 'primeng/tag';
import { PanelModule } from 'primeng/panel';
import { Card } from 'primeng/card';
import { ExamenPerinatologiaComponent } from '../formulario-perinatologia/formulario-perinatologia.component';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { SpeedDial } from 'primeng/speeddial';
import { ToastModule } from 'primeng/toast';
import { MedicalOrderSectionComponent } from './components/medical-order-section.component';
import { menu } from 'src/app/layout/component/menu/const/menu-datos.const';
import { createMenu } from './const/menu-boton.const';
import { Antecedentes } from '../formulario-perinatologia/model';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { IMCService } from '../formulario-perinatologia/service/imc.service';

interface CategorizedMedicalOrders {
  treatments: MedicalOrder[];
  prescriptions: MedicalOrder[];
  examinations: MedicalOrder[];
}

interface MedicalOrderCategory {
  title: string;
  icon: string;
  orders: MedicalOrder[];
  color: string;
}
@Component({
  selector: 'app-medical-history',
  imports: [
    ProgressSpinner,
    Button,
    CommonModule,
    Dialog,
    Tag,
    PanelModule,
    Card,
    ExamenPerinatologiaComponent,
    SpeedDial,
    ToastModule,
    MedicalOrderSectionComponent,
    ConfirmDialog,
  ],
  templateUrl: './examen-perinatologia.component.html',
  styleUrl: './examen-perinatologia.component.scss',
  providers: [MessageService, ConfirmationService],
})
export default class ExamenPerinatologia {
  //stores
  private pacienteStore = inject(PacienteStore);
  private evolutionOrderStore = inject(EvolutionOrderStore);
  private medicalHistoryStore = inject(MedicalHistoryStore);
  private medicalOrderStore = inject(MedicalOrderStore);
  private MOPrescripcionStore = inject(MedicalOrderPrescriptionStore);
  private MOExaminationStore = inject(MedicalOrderExaminationStore);
  private MOTratamientoStore = inject(MedicalOrderTratamientoStore);
  private pdfService = inject(GeneradorPDFService);
  private evolutionStore = inject(EvolutionOrderStore);

  //injecciones
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  //signals
  public antecedentes = signal<Antecedentes | null>(null);
  public datosSolicitados = signal<boolean>(false);
  isloading = signal<boolean>(false);
  evolutionActual = signal<DTOEvolutionRecordReceive | null>(null);
  recienteOrderId: number | null = null;
  actualEvolutionId = signal<number | null>(null);
  public minimalEvolutions = signal<MinimalEvolutionRecords[]>([]);
  private _idUsuario = signal<number>(0);
  selectedId: number | null = null;
  isOpen = false;
  noShow = false;
  public nuevoEvolutionOrder = signal<boolean>(false);
  items: MenuItem[];

  categorizedOrders: CategorizedMedicalOrders = {
    treatments: [],
    prescriptions: [],
    examinations: [],
  };
  unionEvoMedical = inject(UnionEvolutionMedicalService);

  orderCategories: MedicalOrderCategory[] = medicalOrderCategory;

  constructor() {
    effect(() => {
      const medicalOrder = this.medicalOrderStore.medicalOrders();
      if (medicalOrder) {
        this.categorizeOrders(medicalOrder);
      }
    });
    effect(() => {
      const data = this.pacienteStore.paciente();
      if (data) {
        this._idUsuario.set(data.id!);
        this.getHistory(data);
      }
    });
    effect(() => {
      const data = this.evolutionOrderStore.evolution();
      if (data) {
        this.actualEvolutionId.set(data.id!);
        this.EvolutionOrderSeleccionada(data.id!);
      }
    });
    effect(() => {
      const antecedentes = this.antecedentes();
      if (antecedentes) {
        console.log('effect antecedentes:', antecedentes);
      }
    });
    this.items = createMenu(this.messageService, {
      onEdit: () => this.editar(),
      guardar: () => this.confirmacionGuardar(),
      onDelete: () => this.eliminar(),
    });
  }

  editar() {}
  confirmacionGuardar() {
    this.confirmationService.confirm({
      message: 'Estas seguro de guardar esta evolucion?',
      header: 'Confirmation',
      closable: true,
      closeOnEscape: true,
      icon: 'pi pi-exclamation-triangle',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Save',
      },
      accept: () => {
        this.datosSolicitados.set(true);
        setTimeout(() => {
          this.validarDatos();
        }, 10);
      },
      reject: () => {},
    });
  }
  validarDatos() {
    console.log('antecedentes:', this.antecedentes());
  }
  llegaronAntecedentes(antecedentes: Antecedentes) {
    this.antecedentes.set(antecedentes);
  }
  eliminar() {}
  get idEvolution() {
    return this.evolutionOrderStore.idEvolution();
  }
  get isNuevo() {
    return this.evolutionOrderStore.esNuevo();
  }
  get creatingEvo() {
    return this.evolutionOrderStore.localEvolution();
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
  }
  CancelarCreacion() {
    this.isCreated(),
      this.unionEvoMedical.eliminarValoresMedicalOrders(this._idUsuario());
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
      if (!data) return;
      this.medicalHistoryStore.setHistoriaPerinatal(data.data);
      console.log('get histori, check', data);
      //ojo aqui esto esta raro con el tema del id
      this.getMedicalOrder(data.data.minimalEvolutionRecords[0].id);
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
        this.evolutionActual.set(data.data);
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
      const data = await this.medicalOrderStore.getOrdenesByEvolution(id);
      if (!data.data.page) return;
      this.medicalOrderStore.setMedicalOrders(data.data.page);
    } catch (error) {
      throw error;
    }
  }

  categorizeOrders(orders: MedicalOrder[] | null) {
    if (!orders) {
      this.resetCategories();
      return;
    }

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
    // const dialogRef = this.dialog.open(MenuMOExaminationComponent, {
    //   autoFocus: false,
    //   data: { id },
    // });
    // dialogRef.afterClosed().subscribe((result) => {
    //   console.log('El modal se cerró');
    // });
  }
  nuevoRegistroMedico() {
    // Swal.fire({
    //   title: 'Selecciona una opcion',
    //   text: 'Como desea Crear el Registro medico? ',
    //   showCancelButton: true,
    //   showDenyButton: true,
    //   confirmButtonText: 'Nuevo (en blanco)',
    //   denyButtonText: `Apartir del Mas reciente`,
    //   icon: 'info',
    // }).then((result) => {
    //   if (result.isConfirmed) {
    //     this.CrearEvoNuevo();
    //     this.resetCategories();
    //   } else if (result.isDenied && this.actualEvolutionId) {
    //     this.CrearEvoNuevoApartirViejo();
    //     this.resetCategories();
    //   }
    // });
  }
  isCreated() {
    this.CambiarIsNuevo(false);
    this.EliminarRegsitroLocal();
  }
  enviarNuevo(data: Partial<EvolutionRecord>) {
    this.categorizeOrders(null);
    this.CambiarIsNuevo(true);
    this.selectedId = null;
  }
  CrearEvoNuevoApartirViejo() {
    this.categorizedOrders;
    this.EliminarRegsitroLocal();
    this.nuevoEvolutionOrder.set(true);
    this.evolutionStore.setEvolution(this.evolutionActual()!);
    this.selectedId = null;
  }
  CrearEvoNuevo() {
    this.categorizedOrders;
    this.EliminarRegsitroLocal();
    this.nuevoEvolutionOrder.set(true);
    this.selectedId = null;
  }

  EliminarRegsitroLocal() {
    this.evolutionStore.deleteEvolutionLocal();
  }
  enviarTempMOE(MOExaminationTemp: MedicalOrderExamination) {
    this.MOExaminationStore.setMOExamination(MOExaminationTemp);
  }
  enviarTempMOT(MOTreatmentTemp: MedicalOrderTreatment, id: string) {
    this.MOTratamientoStore.setMOTtreatment(MOTreatmentTemp);
    this.MOTratamientoStore.setID(id.toString());
  }
  trackByOrderId(index: number, order: MedicalOrder): number {
    return parseInt(order.id!.toString());
  }
  enviarTempMOP(MOPrescriptionTemp: MedicalOrderPrescription) {
    this.MOPrescripcionStore.setMOPtemp(MOPrescriptionTemp);
  }
}
