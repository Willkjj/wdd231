import { setHeaderFooter } from "./setHeaderFooter.mjs"
import { getParkData, getParkVisitorCenterData } from "./parkService.mjs"
import "../css/style.css"; // we can do this type of import because we are using Vite
import "../css/visitor-center.css";
import { listTemplate, vcAddressesListTemplate, vcAmenityTemplate, vcContactsTemplate, vcDetailsTemplate, vcDirectionsTemplate, vcImageTemplate, vcInfoTemplate, vcTitleTemplate } from "./templates.mjs";

const parkCode = "yell"

function getParam(param) {
    const search = location.search
    const params = new URLSearchParams(search)
    return params.get(param)
}

function buildPage(data) {
    document.querySelector(".vc-name").innerHTML = vcTitleTemplate(data.name)
    document.querySelector(".vc-info").innerHTML = vcInfoTemplate(data)
    
    const detailsEL = document.querySelector(".vc-details-list")
    detailsEL.innerHTML = ""

    const addressHTML = vcAddressesListTemplate(data.addresses)
    detailsEL.insertAdjacentHTML(
        "beforeend",
        vcDetailsTemplate(
            "vcAddresses",
            "Addresses",
            "heading-icon_map-pin",
            addressHTML
        )
    )


    detailsEL.insertAdjacentHTML(
        "beforeend",
        vcDetailsTemplate(
            "vcDirections",
            "Directions",
            "directions",
            vcDirectionsTemplate(data.directionsInfo)
        )
    )
    const amenitiesHTML = listTemplate(data.amenities, vcAmenityTemplate)
    
    detailsEL.insertAdjacentHTML(
        "beforeend",
        vcDetailsTemplate(
            "vcAmenities",
            "Amenities",
            "heading-icon_info",
            amenitiesHTML
        )
    )
    const conactHTML = vcContactsTemplate(data.contacts)
    detailsEL.insertAdjacentHTML(
        "beforeend",
        vcDetailsTemplate(
            "vcContaqcts",
            "Contacts",
            "phone",
            conactHTML
        )
    )

    const galleryHTML = listTemplate(data.images, vcImageTemplate)
    document.querySelector(".vc-gallery").insertAdjacentHTML("beforeend", galleryHTML)
}


async function init() {
    const parkData = await getParkData(parkCode);
    const id = getParam("id")
    const centerDetails = await getParkVisitorCenterData(id)
    setHeaderFooter(parkData)
    buildPage(centerDetails)

}

init()