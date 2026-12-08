import { ImportSet } from '@servicenow/sdk/core'

ImportSet({
    $id: Now.ID['8982f31f872b72502c7932a70cbb35c2'],
    name: 'Elipse Monitoring',
    targetTable: 'x_tn150_terra_no_2_ellipse_monitoring',
    sourceTable: 'x_tn150_terra_nova_elipse_alert',
    order: 200,
    active: true,
    runBusinessRules: true,
    fields: {
        type: {
            sourceField: 'u_type',
            choiceAction: 'create',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        data: {
            sourceField: 'u_data',
            choiceAction: 'create',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        date: {
            sourceField: 'u_date',
            choiceAction: 'create',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
    },
    runScript: true,
    script: Now.include('./sys_transform_map_8982f31f872b72502c7932a70cbb35c2.js'),
    $meta: {
        useEsLatest: true,
    },
})
