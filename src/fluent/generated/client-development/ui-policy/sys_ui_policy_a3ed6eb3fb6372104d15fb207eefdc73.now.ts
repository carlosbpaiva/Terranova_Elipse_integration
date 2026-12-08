import { UiPolicy } from '@servicenow/sdk/core'

UiPolicy({
    $id: Now.ID['a3ed6eb3fb6372104d15fb207eefdc73'],
    table: 'x_tn150_terra_no_2_ellipse_monitoring',
    shortDescription: 'EDX - Field type show Data',
    isolateScript: true,
    conditions: 'type!=25^EQ',
    actions: [
        {
            field: 'data',
            visible: true,
            table: 'x_tn150_terra_no_2_ellipse_monitoring',
        },
    ],
})
