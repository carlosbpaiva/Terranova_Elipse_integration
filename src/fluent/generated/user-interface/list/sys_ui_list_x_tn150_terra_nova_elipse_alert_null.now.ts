import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_tn150_terra_nova_elipse_alert',
    view: default_view,
    columns: ['import_set_run', 'template_import_log', 'u_area', 'u_correlation_id', 'u_data', 'u_message', 'u_type'],
})
