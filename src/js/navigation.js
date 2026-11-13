export function enableNavigation() {
    enableGlobalNav()
    enableSubMenus()
    
}

function enableGlobalNav() {
    const menuButton = document.querySelector("#global-nav-toggle")

    menuButton.addEventListener("click", (e) => {
        let target = e.target
        document.querySelector(".global-nav").classList.toggle("show")   
        
        if (target != "BUTTON") {
            target = target.closest("button")
        }
        
        if (document.querySelector(".global-nav").classList.contains("show")) {
            target.setAttribute("aria-explanded", true)
        } else {
            target.setAttribute("aria-expanded", false)
        }

    })

}

function enableSubMenus() {
    const subMenus = document.querySelectorAll(".global-nav__split-button__toggle")

    subMenus.forEach((item) => item.addEventListener("click", (e) => {
        e.currentTarget
            .closest("li")
            .querySelector(".global-nav__sub-list")
            .classList.toggle("show")
        e.currentTarget.querySelector(".icon").classList.toggle("rotate")
        })
    )
}