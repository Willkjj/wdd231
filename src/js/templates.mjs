import { ESModulesEvaluator } from 'vite/module-runner';
import spritePath from '../images/sprite.symbol.svg';

export function parkInfoTemplate(info) {
    return `<a href="/" class="hero-banner-title">${info.name}</a>
    <p class="hero-banner-subtitle">
    <span>${info.designation}<span>
    <span>${info.states}<span>
    </p>`;
}

export function mediaCardTemplate(info) {
    return `<div class="mediaCard">
    <a href="${info.link}">
    <img src=${info.image}></img>
    <h3>${info.name}</h2></a>
    <p>${info.description}</p>
    </div>`
}

export function footerTemplate(info) {
    const mailing = getMailingAddress(info.addresses)
    const voice = getVoicePhone(info.contacts.phoneNumbers)

    return `<section class="contact">
    <h3>Contact Info</h3>
    <h4>Mailing Address:</h4>
    <div><p>${mailing.line1}</p>
    <p>${mailing.city}, ${mailing.stateCode} ${mailing.postalCode}</p></div>
    <h4>Phone:</h4>
    <p>${voice}</p>
    </section>`;
}
function getMailingAddress(addresses) {
    const mailing = addresses.find((address) => address.type === "Mailing");
    return mailing;
}

function getVoicePhone(phoneNumbers) {
    const voice = phoneNumbers.find((number) => number.type === "Voice");
    return voice.phoneNumber;
}

export function alertsTemplate(alert) {
    let type = ""
    switch (alert.category) {
        case "Park Closure":
            type = "closure"
            break
        default:
            type = alert.category.toLowerCase()
    }
    return `<li class="alert">
    <svg class="icon alert-${type}" role="presentation" focusable="false" aria-hidden="true">
        <use xlink:href="${spritePath}#alert-${type}"></use>
    </svg>
    <div>
    <h3 class="alert-${type}">${alert.title}</h3    >
    <p>${alert.description}</p>
    </div>
    </li>
    `
}

export function parkServicesTemplate(parkService) {
    return `<li>
    <h3><a href="visitor-center.html?id=${parkService.id}">${parkService.name}</a></h3>
    <p>${parkService.description}</p>
    <p>${parkService.directionsInfo}<p>
    </li>
    `
}

export function activitiesTemplate(activity) {
    return `
    <li>${activity.name}</li>
    `
}
export function iconTemplate(iconID) {
    return `
    <svg class="icon" role="presentation" focusable="false">
    <use
        xmlns:xlink="http://www.w3.org/1999/xlink"
        xlink:href="/images/sprite.symbol.svg#${iconID}"
        >
    </use>
    </svg>`
}

export function vcDetailsTemplate(elementId, summaryText, iconId, content){
    return `
    <details name="vc-details" id="${elementId}">
        <summary>
            ${iconTemplate(iconId)}
            ${summaryText}
        </summary>
        ${content}
    </details>`
}

export function listTemplate(data, contentTemplate) {
    const html = data.map(contentTemplate)
    return `<ul>${html.join("")}</ul`
}

export function vcImageTemplate(data) {
    return `<li><img src="${data.url}" alt="${data.altText}"><li>`
}
export function vcAmenityTemplate(data) {
    return `<li>${data}</li>`
}
export function vcTitleTemplate(text) {
    return `${iconTemplate("ranger-station")} ${text}`
}
export function vcInfoTemplate(data) {
    const image = data.images[0]
    return `
    <figure>
        <img src=${image.url}" alt="${image.altText}" />
        <figcaption>${image.caption} <span>${image.credit}</span></figcaption>
    </figure>
    <p>${data.description}`
}
function vcAddressTemplate(data) {
    return `
    <section>
        <h3>${data.type} Address</h3>
        <address>
            ${data.line1}<br />
            ${data.city}, ${data.stateCode} ${data.postalCode}
        </address>
    </section>`
}

export function vcAddressesListTemplate(data) {
    const physical = data.find((address) => address.type === "Physical")
    const mailing = data.find((address) => address.type === "Mailing")
    let html = vcAddressTemplate(physical);
    if (mailing) {
        html += vcAddressTemplate(mailing)
    }
    return html
}
export function vcDirectionsTemplate(data) {
    return `<li>${data}</li>`
}
export function vcContactsTemplate(data) {
    return `
    <section class-"vc-contact__email"> 
        <h3>Email Address</h3>
        <a href="email::${data.emailAddresses[0].emailAddress}">Send this visitor center an email</a>
    </section>`
}