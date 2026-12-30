// STRING
// Valida que el valor sea una cadena de texto (string)
// y que no esté vacía ni contenga únicamente espacios en blanco
const isValidString = (value) => {
    return typeof value === 'string' && value.trim().length > 0
}

// NOMBRE DE USUARIO
// Exige al menos dos componentes de nombre, permitiendo
// tildes, ñ, ç, espacios, puntos, guiones y apóstrofos
const FULL_NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[.' -][A-Za-zÀ-ÖØ-öø-ÿ]+)+$/

// Valida el tipo de dato y el formato del nombre completo
const isValidFullName = (name) => {
    if (typeof name !== 'string') return false
    return FULL_NAME_REGEX.test(name.trim())
}

// TELÉFONO
// Exige el prefijo +34 seguido de 9 dígitos,
// empezando por 6, 7, 8 o 9
const PHONE_REGEX = /^\+34[6789][0-9]{8}$/

// Normaliza el número de teléfono al formato internacional español
const normalizePhone = (phone) => {
    if (typeof phone !== 'string') return ''

    // 1. Elimina espacios en blanco, guiones y paréntesis
    // Ejemplo: "0034 612-34-56-78" -> "0034612345678"
    let cleaned = phone.replace(/[\s\-()]+/g, '').trim()

    // 2. Si empieza por 0034, lo convierte en +34
    if (cleaned.startsWith('0034')) {
        cleaned = '+34' + cleaned.slice(4)
    }

    // 3. Si contiene únicamente los 9 dígitos españoles,
    // añade automáticamente el prefijo +34
    if (/^[6789][0-9]{8}$/.test(cleaned)) {
        cleaned = '+34' + cleaned
    }

    return cleaned
}

// Normaliza el teléfono y comprueba que cumpla el formato requerido
const isValidPhone = (phone) => {
    return PHONE_REGEX.test(normalizePhone(phone))
}

// EMAIL
// Exige un correo electrónico con un formato básico válido
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Valida el tipo de dato y el formato del correo electrónico
const isValidEmail = (email) => {
    if (typeof email !== 'string') return false
    return EMAIL_REGEX.test(email.trim())
}


// CONTRASEÑA
// Exige al menos 6 caracteres y como mínimo un dígito numérico
const PASSWORD_REGEX = /^(?=.*\d).{6,}$/

// Valida que la contraseña cumpla los requisitos establecidos
const isValidPassword = (password) => {
    if (typeof password !== 'string') return false
    return PASSWORD_REGEX.test(password)
}


// AVATAR
// Valida emojis Unicode, incluyendo secuencias compuestas habituales
const EMOJI_REGEX = /^(?:\p{Regional_Indicator}{2}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?(?:\u200D\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?)*)$/u

// Valida que el valor sea una cadena de texto
// y corresponda a un emoji admitido por la expresión regular
const isValidEmoji = (emoji) => {
    if (typeof emoji !== 'string') return false
    return EMOJI_REGEX.test(emoji.trim())
}

// Valida colores hexadecimales de 6 dígitos
const HEX_COLOR_REGEX = /^#[0-9A-Fa-f]{6}$/

// Valida el tipo de dato y el formato hexadecimal del color
const isValidHexColor = (color) => {
    if (typeof color !== 'string') return false
    return HEX_COLOR_REGEX.test(color.trim())
}

// FECHAS
// Valida que la fecha exista y sea una fecha válida
const isValidDate = (date) => {
    if (!date) return false

    if (typeof date !== 'string' && !(date instanceof Date)) return false

    return !Number.isNaN(new Date(date).getTime())
}

// Valida que ambas fechas sean válidas y que la fecha
// de finalización no sea anterior a la fecha de inicio
const isValidDateRange = (startDate, endDate) => {
    if (!isValidDate(startDate) || !isValidDate(endDate)) return false

    return new Date(endDate) >= new Date(startDate)
}

// PRESUPUESTO
// Valida que el presupuesto sea un número entero estricto mayor o igual que 1
const isValidBudget = (budget) => {
  if (typeof budget !== 'number' && typeof budget !== 'string') {
    return false;
  }

  const numericBudget = Number(budget);

  return Number.isInteger(numericBudget) && numericBudget >= 1;
};

export const VALIDATORS = {
    isValidString,

    FULL_NAME_REGEX,
    isValidFullName,

    PHONE_REGEX,
    normalizePhone,
    isValidPhone,

    EMAIL_REGEX,
    isValidEmail,

    PASSWORD_REGEX,
    isValidPassword,

    EMOJI_REGEX,
    isValidEmoji,

    HEX_COLOR_REGEX,
    isValidHexColor,

    isValidDate,
    isValidDateRange,

    isValidBudget,
}