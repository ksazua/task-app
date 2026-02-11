// ============================================================
// Translations - Spanish language support
// ============================================================

export const t = {
  // General
  search: "Buscar...",
  filter: "Filtrar",
  create: "Crear",
  edit: "Editar",
  delete: "Eliminar",
  cancel: "Cancelar",
  save: "Guardar",
  close: "Cerrar",
  
  // Sidebar
  inbox: "Bandeja",
  reports: "Reportes",
  notifications: "Notificaciones",
  invoice: "Facturas",
  archive: "Archivo",
  projects: "Proyectos",
  departments: "Departamentos",
  createProject: "Crear proyecto",
  createNewIssue: "Crear nueva tarea",
  
  // Views
  board: "Tablero",
  todo: "Por hacer",
  table: "Tabla",
  list: "Lista",
  
  // Task Status
  planned: "Planeado",
  inProgress: "En progreso",
  done: "Completado",
  finished: "Finalizado",
  
  // Task Priority
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente",
  
  // Roles
  admin: "Administrador",
  pm: "Gerente de Proyecto",
  member: "Miembro",
  client: "Cliente",
  switchRole: "Cambiar rol",
  
  // Task fields
  title: "Título",
  description: "Descripción",
  priority: "Prioridad",
  status: "Estado",
  assignee: "Asignado a",
  assignees: "Asignados",
  deadline: "Fecha límite",
  estimatedHours: "Horas estimadas",
  actualHours: "Horas reales",
  progress: "Progreso",
  tags: "Etiquetas",
  delayReason: "Razón del retraso",
  attachments: "Adjuntos",
  comments: "Comentarios",
  subtasks: "Subtareas",
  
  // Actions
  createTask: "Crear tarea",
  createSubtask: "Crear subtarea",
  createDepartment: "Crear departamento",
  assignTask: "Asignar tarea",
  editTask: "Editar tarea",
  deleteTask: "Eliminar tarea",
  markComplete: "Marcar como completado",
  requestApproval: "Solicitar aprobación",
  approve: "Aprobar",
  reject: "Rechazar",
  
  // Project
  projectName: "Nombre del proyecto",
  projectDescription: "Descripción del proyecto",
  startDate: "Fecha de inicio",
  color: "Color",
  
  // Department
  departmentName: "Nombre del departamento",
  members: "Miembros",
  webDevelopment: "Desarrollo Web",
  mobileDevelopment: "Desarrollo Móvil",
  marketing: "Marketing",
  departments: "Módulos",
  
  // Theme & Account
  theme: "Tema",
  account: "Cuenta",
  logout: "Cerrar sesión",
  
  // Messages
  noTasksFound: "No se encontraron tareas",
  noProjectsFound: "No se encontraron proyectos",
  selectTask: "Selecciona una tarea para ver los detalles",
  taskCreated: "Tarea creada exitosamente",
  projectCreated: "Proyecto creado exitosamente",
  departmentCreated: "Departamento creado exitosamente",
}

export const STATUS_MAP: Record<string, string> = {
  TODO: "Por hacer",
  IN_PROGRESS: "En progreso",
  COMPLETED: "Completado",
  FINISHED: "Finalizado",
}

export const PRIORITY_MAP: Record<string, string> = {
  LOW: "Baja",
  MEDIUM: "Media",
  HIGH: "Alta",
  URGENT: "Urgente",
}

export const ROLE_MAP: Record<string, string> = {
  ADMIN: "Administrador",
  PM: "Gerente de Proyecto",
  MEMBER: "Miembro",
  CLIENT: "Cliente",
}
