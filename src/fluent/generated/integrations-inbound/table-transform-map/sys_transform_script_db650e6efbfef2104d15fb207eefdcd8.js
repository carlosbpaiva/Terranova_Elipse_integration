(function runTransformScript(source, map, log, target /*undefined onStart*/ ) {

    target.short_description = source.u_message;
    target.contact_type = 'integration';
    target.u_incident_type = 'infrastructure';
    target.category = 'data_center';

    target.u_infrastructure_affected = getCmdbTable(source.u_area);
    target.assignment_group = getCiSupportGroup(source.u_area);
    target.u_site = getCiSite(source.u_area);


    function getCiInformation(ciName, ciField) {
        var ciFieldValue = "";

        var grCmdbCi = new GlideRecord('cmdb_ci');
        grCmdbCi.addQuery('name', ciName);
        grCmdbCi.query();

        if (grCmdbCi.next()) {
            ciFieldValue = grCmdbCi.getValue(ciField);
        }

        return ciFieldValue;
    }

    function getCmdbTable(ciName) {
        var tableSysId = "";

        var ciClassName = getCiInformation(ciName, 'sys_class_name');

        var grTableCmdb = new GlideRecord('sys_db_object');
        grTableCmdb.addQuery('name', ciClassName);
        grTableCmdb.query();

        if (grTableCmdb.next()) {
            tableSysId = grTableCmdb.sys_id;
        }

        return tableSysId;
    }

    function getCiSupportGroup(ciName) {
        var ciSupportGroup = getCiInformation(ciName, 'support_group');

        if (ciSupportGroup == "") {
            ciSupportGroup = '0c587edefba2fe504d15fb207eefdc44'; //TQROSA01_DC_Management
        }

        return ciSupportGroup;
    }

    function getCiSite(ciName) {
        var incSite = "";

        var locationId = getCiInformation(ciName, 'location');

        if (locationId && locationId != "") {
            var grLocation = new GlideRecord('cmn_location');

            while (locationId) {
                if (!grLocation.get(locationId)) {
                    break;
                }

                var grDataCenter = new GlideRecord('cmdb_ci_datacenter');
                grDataCenter.addQuery('location', grLocation.sys_id);
                grDataCenter.setLimit(1);
                grDataCenter.query();

                if (grDataCenter.next()) {
                    incSite = grDataCenter.sys_id;
                }

                locationId = grLocation.parent;
            }
        }

        return incSite;
    }

})(source, map, log, target);