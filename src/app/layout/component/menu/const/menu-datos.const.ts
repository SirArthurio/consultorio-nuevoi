import { itemsMenu } from '../model/type/menuItems.type';

export const menu: itemsMenu[] = [
  {
    label: 'Menu Principal',
    roles: ['profesor', 'doctor', 'superadmin'],
    items: [
      {
        label: 'Dashboard',
        icon: 'pi pi-fw pi-home',
        routerLink: ['/'],
        roles: ['profesor', 'student', 'superadmin'],
      },
    ],
  },
  {
    label: 'Medico',
    roles: ['doctor'],
    items: [
      {
        label: 'Examenes',
        icon: 'pi pi-file',
        routerLink: ['/'],
        roles: ['doctor'],
        items: [
          {
            icon: 'pi pi-cog',
            label: 'Realizar Examen',
            routerLink: ['/medico/examenes/realizar-examen'],
            roles: ['superadmin', 'profesor'],
          },
        ],
      },
    ],
  },
  {
    label: 'Gestion',
    roles: ['superadmin', 'doctor'],
    items: [
      {
        label: 'Examenes',
        icon: 'pi pi-cog',
        items: [
          {
            icon: 'pi pi-cog',
            label: 'Realizar Examen',
            routerLink: ['/medico/examenes/realizar-examen'],
            roles: ['superadmin', 'profesor'],
          },
          {
            icon: 'pi pi-cog',
            label: 'Ver Convocatorias',
            routerLink: ['/admin/convocatorias/ver-convocatorias'],
            roles: ['superadmin', 'profesor'],
          },
        ],
      },
      {
        label: 'Gestion de Usuarios',
        icon: 'pi pi-users',
        items: [
          {
            icon: 'pi pi-users',
            label: 'Medicos',
            roles: ['superadmin', 'doctor'],
            items: [
              {
                icon: 'pi pi-users',
                label: 'Crear Medico',

                routerLink: ['/admin/medico/crear-medico'],
                roles: ['superadmin'],
              },
              {
                icon: 'pi pi-users',
                label: 'Ver Medicos',
                routerLink: ['/admin/medico/ver-medicos'],
                roles: ['superadmin'],
              },
            ],
          },

          {
            icon: 'pi pi-users',
            label: 'Secretarias',
            roles: ['superadmin', 'doctor', 'secretarie'],
            items: [
              {
                icon: 'pi pi-users',
                label: 'Crear Secretaria',

                routerLink: ['/common/secretaria/crear-secretaria'],
                roles: ['superadmin', 'doctor', 'secretarie'],
              },
              {
                icon: 'pi pi-users',
                label: 'Ver Secretarias',
                routerLink: ['/common/secretaria/ver-secretarias'],
                roles: ['superadmin', 'doctor', 'secretarie'],
              },
            ],
          },
          {
            icon: 'pi pi-users',
            label: 'Pacientes',
            roles: ['superadmin', 'doctor', 'secretarie'],
            items: [
              {
                icon: 'pi pi-users',
                label: 'Crear Paciente',

                routerLink: ['/common/paciente/crear-paciente'],
                roles: ['superadmin'],
              },
              {
                icon: 'pi pi-users',
                label: 'Ver Pacientes',
                routerLink: ['/common/paciente/ver-pacientes'],
                roles: ['superadmin'],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: 'Configuracion',
    roles: ['profesor', 'student', 'superadmin'],
    items: [
      {
        label: 'Configurar perfil',
        icon: 'pi pi-cog',
        routerLink: ['/pages/configuration'],
        roles: ['profesor', 'student', 'superadmin'],
      },
    ],
  },
];
