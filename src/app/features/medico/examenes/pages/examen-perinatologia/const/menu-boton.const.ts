import { MenuItem } from 'primeng/api';
import { MessageService } from 'primeng/api';

export function createMenu(
  messageService: MessageService,
  callbacks: {
    onEdit: () => void;
    guardar: () => void;
    onDelete: () => void;
  }
): MenuItem[] {
  return [
    {
      icon: 'pi pi-pencil',
      label: 'Editar',
      command: () => {
        messageService.add({
          severity: 'info',
          summary: 'Editar',
          detail: 'Editando registro',
        });
        callbacks.onEdit();
      },
    },
    {
      icon: 'pi pi-save',
      label: 'Guardar',
      command: () => {
        callbacks.guardar();
      },
    },
    {
      icon: 'pi pi-trash',
      label: 'Eliminar',
      command: () => {
        messageService.add({
          severity: 'error',
          summary: 'Eliminar',
          detail: 'Registro eliminado',
        });
        callbacks.onDelete();
      },
    },
  ];
}
