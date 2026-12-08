import { UiPolicy } from '@servicenow/sdk/core'

UiPolicy({
    $id: Now.ID['451d6673fb6372104d15fb207eefdc76'],
    table: 'x_tn150_terra_no_2_ellipse_monitoring',
    shortDescription: 'EDX - Field type Report Name, Report Type',
    isolateScript: true,
    conditions: 'type=25^EQ',
    actions: [
        {
            field: 'report_name',
            visible: true,
            table: 'x_tn150_terra_no_2_ellipse_monitoring',
        },
        {
            field: 'report',
            visible: true,
            table: 'x_tn150_terra_no_2_ellipse_monitoring',
        },
        {
            field: 'report_type',
            visible: true,
            table: 'x_tn150_terra_no_2_ellipse_monitoring',
        },
    ],
})
