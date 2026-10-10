export const TrainingMessages = {
    LOAD_LIST_ERROR: 'No se pudieron cargar los entrenamientos',
    CREATE_ERROR: 'No se pudo crear el entrenamiento',
    CREATE_SUCCESS: 'Entrenamiento creado',
    NAME_ALREADY_IN_USE: 'Ya tenés un entrenamiento con ese nombre',
    ADD_WEEK_ERROR: 'No se pudo agregar la semana',
    ADD_WEEK_SUCCESS: 'Semana agregada',
    SAVE_DAY_ERROR: 'No se pudo guardar el día: se vuelve a intentar con el próximo cambio.',
    SYNC_ONE_SUCCESS: 'Se guardó el día que registraste sin conexión',
    SYNC_MANY_SUCCESS: (count: number) => `Se guardaron los ${count} días que registraste sin conexión`,
    SYNC_DROPPED_ERROR: 'Un día registrado sin conexión no se pudo guardar: revisalo y volvé a cargarlo.',
    REMOVE_ERROR: 'No se pudo eliminar el entrenamiento',
    REMOVE_SUCCESS: 'Entrenamiento eliminado',
}
