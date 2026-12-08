import { default_view, List } from '@servicenow/sdk/core'

List({
    table: 'x_tn150_terra_no_2_ellipse_monitoring',
    view: default_view,
    columns: ['number', 'approval', 'data', 'date', 'report', 'type'],
})
