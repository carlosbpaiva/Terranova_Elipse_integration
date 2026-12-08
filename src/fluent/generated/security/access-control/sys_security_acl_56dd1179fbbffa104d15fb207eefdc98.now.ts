import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['56dd1179fbbffa104d15fb207eefdc98'],
    description: 'Default access control on x_tn150_terra_no_2_ellipse_monitoring',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['sn_customerservice_manager'],
    table: 'x_tn150_terra_no_2_ellipse_monitoring',
})
