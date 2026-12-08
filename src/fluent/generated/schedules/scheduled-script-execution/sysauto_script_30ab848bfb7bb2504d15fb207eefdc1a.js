var monitoringIds = [];

var ellipseMonitoringGR = new GlideRecord('x_tn150_terra_no_2_ellipse_monitoring');
ellipseMonitoringGR.addEncodedQuery('sys_created_on<javascript:gs.beginningOfToday()');
ellipseMonitoringGR.query();
while (ellipseMonitoringGR.next()) {
    monitoringIds.push(ellipseMonitoringGR.getUniqueValue());
}

if (monitoringIds.length > 0) {

    var attachmentGR = new GlideRecord('sys_attachment');
    attachmentGR.addQuery('table_sys_id', 'IN', monitoringIds);
    attachmentGR.deleteMultiple();

    var deleteMonitoringGR = new GlideRecord('x_tn150_terra_no_2_ellipse_monitoring');
    deleteMonitoringGR.addQuery('sys_id', 'IN', monitoringIds);
    deleteMonitoringGR.deleteMultiple();

    gs.info('Limpeza de #TABLE MONITORING: ' + monitoringIds.length);
}