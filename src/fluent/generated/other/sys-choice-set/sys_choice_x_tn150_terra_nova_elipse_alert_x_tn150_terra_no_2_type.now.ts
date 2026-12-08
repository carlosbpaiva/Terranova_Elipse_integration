import { ChoiceSet } from '@servicenow/sdk/core'

ChoiceSet({
    table: 'x_tn150_terra_nova_elipse_alert',
    field: 'x_tn150_terra_no_2_type',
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
                label: 'DH1 Humidity',
                sequence: 400,
            },
            {
                label: 'Umidade DH1',
                sequence: 400,
                language: 'pb',
            },
            {
                label: 'Humedad DH1',
                sequence: 400,
                language: 'es',
            },
        ],
        5: [
            {
                label: 'Temperatura DH1',
                sequence: 500,
                language: 'es',
            },
            {
                label: 'Temperatura DH1',
                sequence: 500,
                language: 'pb',
            },
            {
                label: 'DH1 temperature',
                sequence: 500,
            },
        ],
        6: [
            {
                label: 'Humedad DH2',
                sequence: 600,
                language: 'es',
            },
            {
                label: 'DH2 Humidity',
                sequence: 600,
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
                label: 'Temperatura DH2',
                sequence: 700,
                language: 'pb',
            },
            {
                label: 'temperatura DH2',
                sequence: 700,
                language: 'es',
            },
        ],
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
})
