// Global variables
let activeDropdown = null

// DOM elements
const navButtons = document.querySelectorAll(".nav-btn")
const dropdownMenus = document.querySelectorAll(".dropdown-menu")

// Initialize event listeners
document.addEventListener("DOMContentLoaded", () => {
  initializeDropdowns()
  initializeClickOutside()
})

// Initialize dropdown functionality
function initializeDropdowns() {
  navButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const dropdownName = this.getAttribute("data-dropdown")
      handleDropdownToggle(dropdownName)
    })
  })
}

// Handle dropdown toggle
function handleDropdownToggle(section) {
  if (activeDropdown === section) {
    closeDropdown()
  } else {
    openDropdown(section)
  }
}

// Open dropdown
function openDropdown(section) {
  // Close any currently open dropdown
  closeDropdown()

  // Open the new dropdown
  const dropdown = document.getElementById(`dropdown-${section}`)
  if (dropdown) {
    dropdown.classList.add("active")
    activeDropdown = section

    // Add active state to button
    const button = document.querySelector(`[data-dropdown="${section}"]`)
    if (button) {
      button.classList.add("active")
    }
  }
}

// Close dropdown
function closeDropdown() {
  if (activeDropdown) {
    const dropdown = document.getElementById(`dropdown-${activeDropdown}`)
    if (dropdown) {
      dropdown.classList.remove("active")
    }

    // Remove active state from button
    const button = document.querySelector(`[data-dropdown="${activeDropdown}"]`)
    if (button) {
      button.classList.remove("active")
    }

    activeDropdown = null
  }
}

// Initialize click outside functionality
function initializeClickOutside() {
  document.addEventListener("click", (event) => {
    // Check if click is outside dropdown area
    const isDropdownClick = event.target.closest(".dropdown-menu") || event.target.closest(".nav-btn")

    if (!isDropdownClick && activeDropdown) {
      closeDropdown()
    }
  })
}

// Handle search functionality
function handleSearch() {
  const searchInput = document.querySelector(".search-input")
  const searchTerm = searchInput.value.trim()

  if (searchTerm) {
    // Simulate search functionality
    console.log("Searching for:", searchTerm)
    // In a real implementation, this would trigger a search
  }
}

// Add search event listener
document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.querySelector(".search-btn")
  const searchInput = document.querySelector(".search-input")

  if (searchBtn) {
    searchBtn.addEventListener("click", handleSearch)
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        handleSearch()
      }
    })
  }
})

// Handle form submissions (for future use)
function handleFormSubmit(event, formType) {
  event.preventDefault()
  console.log(`Form submitted: ${formType}`)
  // Add form handling logic here
}

// Utility function to get URL parameters
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(name)
}

// Handle responsive navigation
function handleResponsiveNav() {
  const navButtons = document.querySelector(".nav-buttons")
  const isSmallScreen = window.innerWidth < 768

  if (isSmallScreen) {
    // Add mobile-specific behavior if needed
  }
}

// Add resize event listener
window.addEventListener("resize", handleResponsiveNav)

// Initialize responsive behavior
document.addEventListener("DOMContentLoaded", handleResponsiveNav)

// Smooth scrolling for anchor links
document.addEventListener("DOMContentLoaded", () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]')

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        event.preventDefault()
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})

// Handle loading states
function showLoading(element) {
  if (element) {
    element.classList.add("loading")
    element.disabled = true
  }
}

function hideLoading(element) {
  if (element) {
    element.classList.remove("loading")
    element.disabled = false
  }
}

// Error handling
function showError(message) {
  console.error("Error:", message)
  // In a real implementation, show user-friendly error message
}

// Success handling
function showSuccess(message) {
  console.log("Success:", message)
  // In a real implementation, show user-friendly success message
}
