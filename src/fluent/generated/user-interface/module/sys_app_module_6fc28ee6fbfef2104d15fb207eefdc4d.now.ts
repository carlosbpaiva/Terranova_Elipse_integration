import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['6fc28ee6fbfef2104d15fb207eefdc4d'],
    table: 'sys_app_module',
    data: {
        active: true,
        application: '18f23e670a0a0b2400c55b122be52373',
        hint: 'User customized web service',
        image: 'images/icons/web_services_mapped.gifx',
        link_type: 'DIRECT',
        mobile_title: 'Elipse Alert',
        mobile_view_name: 'Mobile',
        order: 1050,
        override_menu_roles: false,
        query: 'v_ws_editor.do?sysparm_query=name=x_tn150_terra_nova_elipse_alert',
        require_confirmation: true,
        sys_domain: 'global',
        sys_domain_path: '/',
        title: 'Elipse Alert',
        uncancelable: false,
    },
})
