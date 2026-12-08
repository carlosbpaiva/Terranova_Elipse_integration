import { ScheduledScript } from '@servicenow/sdk/core'

ScheduledScript({
    $id: Now.ID['30ab848bfb7bb2504d15fb207eefdc1a'],
    name: 'Cleanup: Ellipse Monitoring & Attachments (Jan 1)',
    runAs: '163ca4affb3d3a904d15fb207eefdc87',
    frequency: 'day_and_month_in_year',
    dayOfWeek: 'monday',
    dayOfMonth: 1,
    weekInMonth: 1,
    month: 1,
    executionTime: Time(
        {
            hours: 7,
            minutes: 0,
        },
        'UTC'
    ),
    executionStart: '2026-03-27 11:35:52',
    script: Now.include('./sysauto_script_30ab848bfb7bb2504d15fb207eefdc1a.js'),
})
