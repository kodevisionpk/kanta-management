import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import type { TABLE_ORDER } from "@/lib/queries"

export type CrudTable = keyof typeof TABLE_ORDER

export type FieldDef = {
  name: string
  label: string
  type?: "text" | "number" | "tel" | "select" | "textarea" | "date"
  /** date: یہ تاریخ کسی دوسرے خانے کی تاریخ سے پہلے نہ ہو (مثلاً چھوڑنے کی تاریخ ≥ شمولیت) */
  notBefore?: { field: string; message: string }
  /** select کے اختیارات */
  options?: string[]
  /** ٹیکسٹ خانے کے لیے تجاویز (datalist) */
  suggestions?: string[]
  required?: boolean
  placeholder?: string
  /** نئے ریکارڈ میں پہلے سے بھرا ہوا */
  defaultValue?: string
  /** نمبر / موبائل — بائیں سے دائیں */
  ltr?: boolean
  /** دو کالم کی پوری چوڑائی */
  full?: boolean
  unit?: string
  hint?: string
  /**
   * خانے کے شروع میں چھوٹی فہرست جس کی قیمت الگ کالم میں محفوظ ہوتی ہے
   * (مثلاً والد / ریفرینس)۔ منتخب قیمت کے حساب سے لیبل اور مثال بدل سکتے ہیں۔
   */
  selector?: {
    name: string
    ariaLabel: string
    options: { value: string; label: string }[]
    defaultValue: string
    labels?: Record<string, string>
    placeholders?: Record<string, string>
  }
}

/**
 * فارم بھرتے وقت ملتا جلتا ریکارڈ ڈھونڈنا (مثلاً ایک ہی نام کی پارٹی)۔
 * block: true ہو تو محفوظ نہیں ہوتا؛ ورنہ صرف خبردار کرتا ہے
 */
export type DuplicateCheck<T> = (
  values: Record<string, string>,
  rows: T[],
  recordId: string | null,
) => { block: boolean; message: ReactNode } | null

export type ColumnDef<T> = {
  label: string
  cell: (row: T) => ReactNode
  className?: string
}

export type EntityConfig<T extends { id: string }> = {
  table: CrudTable
  title: string
  description: string
  icon: LucideIcon
  singular: string
  /** مؤنث نام (پارٹی، گاڑی، مل) — "نئی … محفوظ ہو گئی" */
  muannas?: boolean
  fields: FieldDef[]
  columns: ColumnDef<T>[]
  /** جدول کا پہلا («#») کالم: نہ ہو تو 1، 2، 3 گنتی؛ ہو تو ریکارڈ کا اپنا نمبر (مثلاً کھاتہ نمبر) */
  rowNumber?: { label: string; cell: (row: T) => ReactNode }
  searchText: (row: T) => string
  /** موبائل کارڈ */
  cardTitle: (row: T) => ReactNode
  cardSubtitle?: (row: T) => ReactNode
  cardMeta?: (row: T) => ReactNode
  rowActions?: (row: T) => ReactNode
  deleteDescription: (row: T) => ReactNode
  /** عام حذف (ایک قطار) کی بجائے اپنا طریقہ — کامیابی کا پیغام واپس کرے، غلطی پر throw */
  remove?: (row: T) => Promise<string>
  duplicateCheck?: DuplicateCheck<T>
  footer?: (rows: T[]) => ReactNode
}
