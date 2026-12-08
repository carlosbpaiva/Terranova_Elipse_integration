import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['24205b7187abf6102c7932a70cbb35ff'],
    description: 'Default access control on x_tn150_terra_no_2_ellipse_monitoring',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['admin'],
    table: 'x_tn150_terra_no_2_ellipse_monitoring',
})
