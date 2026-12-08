import { Record } from '@servicenow/sdk/core'

// The SDK's transform does not carry the per-field "ES latest" flag on
// transform-map field scripts, so these two existing instance records are
// declared explicitly. Without them the build emits DELETE records for them.
// sys_ids come from the instance (not generated).

// Elipse Alert map → urgency [Script]
Record({
    $id: '2f971e01fb5b3e504d15fb207eefdc06',
    table: 'sys_es_latest_script',
    data: {
        id: '868696cdfb1b3e504d15fb207eefdcdb',
        table: 'sys_transform_entry',
        use_es_latest: true,
    },
})

// Elipse Alert map → impact [Script]
Record({
    $id: '2ac79641fb5b3e504d15fb207eefdc0f',
    table: 'sys_es_latest_script',
    data: {
        id: '2ac79641fb5b3e504d15fb207eefdc0c',
        table: 'sys_transform_entry',
        use_es_latest: true,
    },
})
