import { ImportSet } from '@servicenow/sdk/core'

ImportSet({
    $id: Now.ID['fbc28ee6fbfef2104d15fb207eefdccf'],
    name: 'Elipse Alert',
    targetTable: 'incident',
    sourceTable: 'x_tn150_terra_nova_elipse_alert',
    active: true,
    runBusinessRules: true,
    fields: {
        urgency: {
            sourceField: '[Script]',
            choiceAction: 'ignore',
            sourceScript: `answer = (function transformEntry(source) {

    var sourceUrgency = source.u_urgency;

    var targetUrgency;

    if (sourceUrgency == "0 - Critic") {
        targetUrgency = 0;
    } else if (sourceUrgency == "1 - High") {
        targetUrgency = 1;
    } else if (sourceUrgency == "2 - Medium") {
        targetUrgency = 2;
    } else if (sourceUrgency == "3 - Low") {
        targetUrgency = 3;
    } else {
        targetUrgency = 3;
    }

    return targetUrgency; // return the value to be put into the target field

})(source);`,
            useSourceScript: true,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        correlation_id: {
            sourceField: 'u_correlation_id',
            coalesce: true,
            choiceAction: 'create',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        description: {
            sourceField: 'u_message',
            choiceAction: 'create',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        work_start: {
            sourceField: 'u_date',
            choiceAction: 'create',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            // @ts-ignore TS2820: Elipse sends dd/MM/yyyy; valid on the platform but not in the SDK's DateFormat type
            dateFormat: 'dd/MM/yyyy HH:mm:ss',
        },
        impact: {
            sourceField: '[Script]',
            choiceAction: 'ignore',
            sourceScript: `answer = (function transformEntry(source) {

    var sourceImpact = source.u_impact;

    var targetImpact;

    if (sourceImpact == "0 - Critic") {
        targetImpact = 0;
    } else if (sourceImpact == "1 - High") {
        targetImpact = 1;
    } else if (sourceImpact == "2 - Medium") {
        targetImpact = 2;
    } else if (sourceImpact == "3 - Low") {
        targetImpact = 3;
    } else {
        targetImpact = 3;
    }

    return targetImpact; // return the value to be put into the target field

})(source);`,
            useSourceScript: true,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        cmdb_ci: {
            sourceField: 'u_area',
            choiceAction: 'ignore',
            sourceScript: `answer = (function transformEntry(source) {

	// Add your code here
	return ""; // return the value to be put into the target field

})(source);`,
            dateFormat: 'yyyy-MM-dd HH:mm:ss',
        },
    },
    scripts: [
        {
            $id: Now.ID['db650e6efbfef2104d15fb207eefdcd8'],
            when: 'onBefore',
            script: Now.include('./sys_transform_script_db650e6efbfef2104d15fb207eefdcd8.js'),
        },
    ],
    runScript: true,
    script: Now.include('./sys_transform_map_fbc28ee6fbfef2104d15fb207eefdccf.js'),
    $meta: {
        useEsLatest: true,
    },
})
