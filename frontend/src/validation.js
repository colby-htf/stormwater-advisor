
export function validate(surfaces, parcelAreaSqft) {
    const errors = { surfaces: {} }
    
    if (!isPositiveNumber(parseFloat(parcelAreaSqft))) {
        errors.parcelAreaSqft = "Square footage must be greater than zero."
    }
    if (surfaces.length == 0) {
        errors.surfaceList = "Request must have at least one surface."
    }

    for (let i = 0; i < surfaces.length; i++){
        const rowErrors = {}
        if (surfaces[i].kind == ""){
            rowErrors.kind = "Must enter surface kind."
        }
        if (surfaces[i].material == ""){
            rowErrors.material = "Must enter surface material type."
        }
        if (!isPositiveNumber(parseFloat(surfaces[i].area_sqft))){
            rowErrors.area_sqft = "Surface area must be greater than zero."
        }
        if (Object.keys(rowErrors).length !== 0){
            errors.surfaces[surfaces[i].id] = rowErrors
        }
    }
    return errors
}

function isPositiveNumber(num) {
    if (num > 0) {
        return true
    }
    return false
}

export function hasErrors(errors) {
    if (errors.parcelAreaSqft != null){
        return true
    }
    if (errors.surfaceList != null){
        return true
    }
    if (Object.keys(errors.surfaces).length > 0){
        return true
    }
    return false
}