import { BooleanColumn, ChoiceColumn, DecimalColumn, GenericColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_tn150_terra_no_2_ellipse_monitoring = Table({
    actions: {
        read: true,
        update: true,
        delete: true,
        create: true,
    },
    allowClientScripts: false,
    allowConfiguration: false,
    allowNewFields: false,
    allowUiActions: false,
    allowWebServiceAccess: true,
    autoNumber: {
        prefix: 'MON',
    },
    label: 'Ellipse Monitoring',
    licensingConfig: {
        licenseModel: 'none',
        isFulfillment: false,
        opDelete: true,
        opInsert: true,
        opUpdate: true,
    },
    name: 'x_tn150_terra_no_2_ellipse_monitoring',
    schema: {
        approval: BooleanColumn({
            label: [
                {
                    label: 'Approval',
                    plural: 'Approvals',
                    language: 'en',
                },
                {
                    label: 'Aprobación',
                    plural: 'Aprobación',
                    language: 'es',
                },
                {
                    label: 'Aprovação',
                    plural: 'Aprovação',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
        report_type: ChoiceColumn({
            choices: {
                1: {
                    label: 'Energy',
                },
                2: {
                    label: 'Colocation',
                },
                3: {
                    label: 'Dedicated Area',
                },
                4: {
                    label: 'MBR',
                },
            },
            dropdown: 'dropdown_with_none',
            label: [
                {
                    label: 'Report Type',
                    plural: 'Report Types',
                    language: 'en',
                },
                {
                    label: 'Tipo de informe',
                    plural: 'Tipo de informe',
                    language: 'es',
                },
                {
                    label: 'Tipo de relatório',
                    plural: 'Tipo de relatório',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
        report_name: StringColumn({
            label: [
                {
                    label: 'Report Name',
                    plural: 'Report Names',
                    language: 'en',
                },
                {
                    label: 'Nombre del informe',
                    plural: 'Nombre del informe',
                    language: 'es',
                },
                {
                    label: 'Nome do relatório',
                    plural: 'Nome do relatório',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
        type: ChoiceColumn({
            choices: {
                1: {
                    label: 'PUE',
                    sequence: 100,
                },
                2: {
                    label: 'Power IT DH1',
                    sequence: 200,
                },
                3: {
                    label: 'Power IT DH2',
                    sequence: 300,
                },
                4: [
                    {
                        label: 'Humedad DH1',
                        sequence: 400,
                        language: 'es',
                    },
                    {
                        label: 'DH1 Humidity',
                        sequence: 400,
                    },
                    {
                        label: 'Umidade DH1',
                        sequence: 400,
                        language: 'pb',
                    },
                ],
                5: [
                    {
                        label: 'Temperatura DH1',
                        sequence: 500,
                        language: 'pb',
                    },
                    {
                        label: '温度 DH-1',
                        sequence: 500,
                        language: 'zh',
                    },
                    {
                        label: 'Temperatura DH1',
                        sequence: 500,
                        language: 'es',
                    },
                    {
                        label: 'DH1 temperature',
                        sequence: 500,
                    },
                ],
                6: [
                    {
                        label: 'DH2 Humidity',
                        sequence: 600,
                    },
                    {
                        label: 'Humedad DH2',
                        sequence: 600,
                        language: 'es',
                    },
                    {
                        label: 'Umidade DH2',
                        sequence: 600,
                        language: 'pb',
                    },
                ],
                7: [
                    {
                        label: 'DH2 temperature',
                        sequence: 700,
                    },
                    {
                        label: 'temperatura DH2',
                        sequence: 700,
                        language: 'es',
                    },
                    {
                        label: 'Temperatura DH2',
                        sequence: 700,
                        language: 'pb',
                    },
                ],
                10: {
                    label: '10',
                    sequence: 0,
                },
                25: [
                    {
                        label: 'Report',
                        sequence: 1000,
                    },
                    {
                        label: 'Relatório',
                        sequence: 1000,
                        language: 'pb',
                    },
                ],
            },
            dropdown: 'dropdown_with_none',
            label: [
                {
                    label: 'Type',
                    plural: 'Types',
                    language: 'en',
                },
                {
                    label: 'Tipo',
                    plural: 'Tipo',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
        date: ChoiceColumn({
            choices: {
                1: [
                    {
                        label: 'Janeiro',
                        sequence: 1,
                        language: 'pb',
                    },
                    {
                        label: 'Enero',
                        sequence: 1,
                        language: 'es',
                    },
                    {
                        label: 'January',
                        sequence: 1,
                    },
                ],
                2: [
                    {
                        label: 'February',
                        sequence: 2,
                    },
                    {
                        label: 'Febrero',
                        sequence: 2,
                        language: 'es',
                    },
                    {
                        label: 'Fevereiro',
                        sequence: 2,
                        language: 'pb',
                    },
                ],
                3: [
                    {
                        label: 'Marzo',
                        sequence: 3,
                        language: 'es',
                    },
                    {
                        label: 'Março',
                        sequence: 3,
                        language: 'pb',
                    },
                    {
                        label: 'March',
                        sequence: 3,
                    },
                ],
                4: [
                    {
                        label: 'Abril',
                        sequence: 4,
                        language: 'pb',
                    },
                    {
                        label: 'Abril',
                        sequence: 4,
                        language: 'es',
                    },
                    {
                        label: 'April',
                        sequence: 4,
                    },
                ],
                5: [
                    {
                        label: 'Maio',
                        sequence: 5,
                        language: 'pb',
                    },
                    {
                        label: 'May',
                        sequence: 5,
                    },
                    {
                        label: 'Mayo',
                        sequence: 5,
                        language: 'es',
                    },
                ],
                6: [
                    {
                        label: 'June',
                        sequence: 6,
                    },
                    {
                        label: 'Junio',
                        sequence: 6,
                        language: 'es',
                    },
                    {
                        label: 'Junho',
                        sequence: 6,
                        language: 'pb',
                    },
                ],
                7: [
                    {
                        label: 'July',
                        sequence: 7,
                    },
                    {
                        label: 'Julho',
                        sequence: 7,
                        language: 'pb',
                    },
                    {
                        label: 'Julio',
                        sequence: 7,
                        language: 'es',
                    },
                ],
                8: [
                    {
                        label: 'Agosto',
                        sequence: 8,
                        language: 'pb',
                    },
                    {
                        label: 'August',
                        sequence: 8,
                    },
                    {
                        label: 'Agosto',
                        sequence: 8,
                        language: 'es',
                    },
                ],
                9: [
                    {
                        label: 'Septiembre',
                        sequence: 9,
                        language: 'es',
                    },
                    {
                        label: 'Setembro',
                        sequence: 9,
                        language: 'pb',
                    },
                    {
                        label: 'September',
                        sequence: 9,
                    },
                ],
                10: [
                    {
                        label: 'Outubro',
                        sequence: 10,
                        language: 'pb',
                    },
                    {
                        label: 'October',
                        sequence: 10,
                    },
                    {
                        label: 'Octubre',
                        sequence: 10,
                        language: 'es',
                    },
                ],
                11: [
                    {
                        label: 'Noviembre',
                        sequence: 11,
                        language: 'es',
                    },
                    {
                        label: 'Novembro',
                        sequence: 11,
                        language: 'pb',
                    },
                    {
                        label: 'November',
                        sequence: 11,
                    },
                ],
                12: [
                    {
                        label: 'Dezembro',
                        sequence: 12,
                        language: 'pb',
                    },
                    {
                        label: 'Diciembre',
                        sequence: 12,
                        language: 'es',
                    },
                    {
                        label: 'December',
                        sequence: 12,
                    },
                ],
                111: {
                    label: '111',
                    sequence: 0,
                },
                '07': {
                    label: '07',
                    sequence: 0,
                },
                '2026-07-01': {
                    label: '2026-07-01',
                    sequence: 0,
                },
            },
            dropdown: 'dropdown_with_none',
            label: [
                {
                    label: 'Date',
                    plural: 'Dates',
                    language: 'en',
                },
                {
                    label: 'Data',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
        number: StringColumn({
            attributes: {
                ignore_filter_on_new: true,
            },
            default: 'javascript:global.getNextObjNumberPadded();',
            maxLength: 40,
            readOnly: true,
        }),
        data: DecimalColumn({
            label: [
                {
                    label: 'Data',
                    plural: 'Data',
                    language: 'en',
                },
                {
                    label: 'Dados',
                    plural: 'Datos',
                    language: 'es',
                },
                {
                    label: 'Dados',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
        report: GenericColumn({
            columnType: 'file_attachment',
            label: [
                {
                    label: 'Report',
                    plural: 'Reports',
                    language: 'en',
                },
                {
                    label: 'Informe',
                    plural: 'Informe',
                    language: 'es',
                },
                {
                    label: 'Relatório',
                    plural: 'Relatório',
                    language: 'pb',
                },
            ],
            maxLength: 40,
        }),
    },
    createAccessControls: true,
})
