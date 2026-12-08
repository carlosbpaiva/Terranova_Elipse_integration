(function transformRow(source, target, map, log, isUpdate) {

    if (source.u_type.nil() && source.u_data.nil() && source.u_date.nil()) {
        ignore = true;
    }

})(source, target, map, log, action === "update");