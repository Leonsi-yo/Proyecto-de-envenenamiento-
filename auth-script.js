// Auth-specific JavaScript functionality

// Utility function to get URL parameters
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(name)
}

// Go back function
function goBack() {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    window.location.href = "../index.html"
  }
}

// Show loading state
function showLoading(element) {
  if (element) {
    element.classList.add("loading")
    element.disabled = true
  }
}

// Hide loading state
function hideLoading(element) {
  if (element) {
    element.classList.remove("loading")
    element.disabled = false
  }
}

// Show error message
function showError(message) {
  // Remove existing error messages
  const existingErrors = document.querySelectorAll(".error")
  existingErrors.forEach((error) => error.remove())

  // Create new error message
  const errorDiv = document.createElement("div")
  errorDiv.className = "error"
  errorDiv.textContent = message

  // Insert after the form
  const form = document.querySelector(".auth-form")
  if (form) {
    form.appendChild(errorDiv)
  }

  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove()
    }
  }, 5000)
}

// Show success message
function showSuccess(message) {
  // Create success message
  const successDiv = document.createElement("div")
  successDiv.className = "success"
  successDiv.style.cssText = "color: #10b981; font-size: 0.875rem; margin-top: 0.5rem; text-align: center;"
  successDiv.textContent = message

  // Insert after the form
  const form = document.querySelector(".auth-form")
  if (form) {
    form.appendChild(successDiv)
  }

  // Auto-remove after 3 seconds
  setTimeout(() => {
    if (successDiv.parentNode) {
      successDiv.remove()
    }
  }, 3000)
}

// Validate email format
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate UVG email
function validateUVGEmail(email) {
  return email.includes("@uvg.edu.gt")
}

// Handle form validation
function validateForm(formData) {
  const errors = []

  if (formData.email) {
    if (!validateEmail(formData.email)) {
      errors.push("Formato de correo electrónico inválido")
    } else if (!validateUVGEmail(formData.email)) {
      errors.push("Debe usar su correo institucional (@uvg.edu.gt)")
    }
  }

  if (formData.password && formData.password.length < 6) {
    errors.push("La contraseña debe tener al menos 6 caracteres")
  }

  return errors
}

// Initialize form validation
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll(".auth-form")

  forms.forEach((form) => {
    const inputs = form.querySelectorAll(".form-input")

    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })

      input.addEventListener("input", function () {
        clearFieldError(this)
      })
    })
  })
})

// Validate individual field
function validateField(field) {
  const value = field.value.trim()
  const fieldType = field.type

  clearFieldError(field)

  if (fieldType === "email" && value) {
    if (!validateEmail(value)) {
      showFieldError(field, "Formato de correo inválido")
    } else if (!validateUVGEmail(value)) {
      showFieldError(field, "Debe usar correo @uvg.edu.gt")
    }
  }

  if (fieldType === "password" && value && value.length < 6) {
    showFieldError(field, "Mínimo 6 caracteres")
  }
}

// Show field-specific error
function showFieldError(field, message) {
  const errorDiv = document.createElement("div")
  errorDiv.className = "field-error"
  errorDiv.style.cssText = "color: #dc2626; font-size: 0.75rem; margin-top: 0.25rem;"
  errorDiv.textContent = message

  field.parentNode.appendChild(errorDiv)
  field.style.borderColor = "#dc2626"
}

// Clear field error
function clearFieldError(field) {
  const existingError = field.parentNode.querySelector(".field-error")
  if (existingError) {
    existingError.remove()
  }
  field.style.borderColor = "#d1d5db"
}

// Handle keyboard navigation
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const activeElement = document.activeElement
    if (activeElement && activeElement.classList.contains("form-input")) {
      const form = activeElement.closest("form")
      if (form) {
        const submitBtn = form.querySelector('button[type="submit"]')
        if (submitBtn && !submitBtn.disabled) {
          submitBtn.click()
        }
      }
    }
  }
})

// Auto-focus first input
document.addEventListener("DOMContentLoaded", () => {
  const firstInput = document.querySelector(".form-input")
  if (firstInput) {
    firstInput.focus()
  }
})

// Handle session timeout (simulate)
let sessionTimeout

function resetSessionTimeout() {
  clearTimeout(sessionTimeout)
  sessionTimeout = setTimeout(
    () => {
      alert("Su sesión ha expirado por inactividad. Será redirigido al inicio.")
      window.location.href = "../index.html"
    },
    30 * 60 * 1000,
  ) // 30 minutes
}

// Reset timeout on user activity
document.addEventListener("DOMContentLoaded", () => {
  resetSessionTimeout()
  ;["mousedown", "mousemove", "keypress", "scroll", "touchstart"].forEach((event) => {
    document.addEventListener(event, resetSessionTimeout, true)
  })
})
