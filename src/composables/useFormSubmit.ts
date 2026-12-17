import { ref } from 'vue'
import { ApiError } from '@/api/client'

/**
 * The state every form needs: per-field errors, one message for the whole form, and a
 * "saving" flag that disables the submit button.
 *
 *   const { errors, formError, saving, submit } = useFormSubmit()
 *   const save = () => submit(() => createHouse(form))
 *
 * `onApiError` runs after the defaults are filled in, so it can add to them or replace them.
 */
export function useFormSubmit(fieldsMessage = 'Please fix the highlighted fields.') {
  const errors = ref<Record<string, string>>({})
  const formError = ref<string | null>(null)
  const saving = ref(false)

  async function submit<T>(
    action: () => Promise<T>,
    onApiError?: (e: ApiError) => void | Promise<void>,
  ): Promise<T | undefined> {
    errors.value = {}
    formError.value = null
    saving.value = true
    try {
      return await action()
    } catch (e) {
      if (!(e instanceof ApiError)) {
        formError.value = String(e)
        return undefined
      }
      errors.value = e.fieldErrors
      formError.value = Object.keys(e.fieldErrors).length ? fieldsMessage : e.message
      await onApiError?.(e)
      return undefined
    } finally {
      saving.value = false
    }
  }

  function reset() {
    errors.value = {}
    formError.value = null
  }

  return { errors, formError, saving, submit, reset }
}
