# TABLE_EVENT_REASON

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TABLE_EVENT_REASON extends java.lang.Enum< TABLE_EVENT_REASON >`

No class-level description documented.

## Constants

- `TableAdvisoryRowLimitEventReason_CriteriaChanged`
- `TableAdvisoryRowLimitEventReason_Illegal`
- `TableAdvisoryRowLimitEventReason_None`
- `TableAdvisoryRowLimitEventReason_PartialDataExistsChanged`
- `TableCellEventReason_DataChanged`
- `TableCellEventReason_Illegal`
- `TableCellEventReason_None`
- `TableChangeEventReason_ColHideChanged`
- `TableChangeEventReason_ColWidthsChanged`
- `TableChangeEventReason_DataChanged`
- `TableChangeEventReason_DataPivoted`
- `TableChangeEventReason_DataSelected`
- `TableChangeEventReason_DataSorted`
- `TableChangeEventReason_FillMatchChanged`
- `TableChangeEventReason_FormatChanged`
- `TableChangeEventReason_GroupByChanged`
- `TableChangeEventReason_GroupSumChanged`
- `TableChangeEventReason_GroupSumsChanged`
- `TableChangeEventReason_Illegal`
- `TableChangeEventReason_NameChanged`
- `TableChangeEventReason_None`
- `TableChangeEventReason_PivotStatusChanged`
- `TableChangeEventReason_RowHideChanged`
- `TableChangeEventReason_RowNameChanged`
- `TableChangeEventReason_RowsDeleted`
- `TableChangeEventReason_TableDestroy`
- `TableChangeEventReason_TitleChanged`
- `TableColCellEventReason_DataChanged`
- `TableColCellEventReason_Illegal`
- `TableColCellEventReason_None`
- `TableColEventReason_ColDataChanged`
- `TableColEventReason_ColHideChanged`
- `TableColEventReason_ColsAdded`
- `TableColEventReason_ColsDeleted`
- `TableColEventReason_FormatChanged`
- `TableColEventReason_FormatCleared`
- `TableColEventReason_FormulaChanged`
- `TableColEventReason_FuncChanged`
- `TableColEventReason_HeaderChanged`
- `TableColEventReason_HeaderJustifyChanged`
- `TableColEventReason_IgnoreCompareChanged`
- `TableColEventReason_Illegal`
- `TableColEventReason_JustifyChanged`
- `TableColEventReason_MaxStringLenChanged`
- `TableColEventReason_NameChanged`
- `TableColEventReason_None`
- `TableColEventReason_SortCompareFuncChanged`
- `TableColEventReason_SortDirectionChanged`
- `TableColEventReason_TitleChanged`
- `TableColEventReason_TypeChanged`
- `TableColEventReason_UserDataChanged`
- `TableColEventReason_WidthChanged`
- `TableEventReason_Illegal`
- `TableEventReason_None`
- `TableRowEventReason_Illegal`
- `TableRowEventReason_NameChanged`
- `TableRowEventReason_None`
- `TableRowEventReason_RowDataChanged`
- `TableRowEventReason_RowHideChanged`
- `TableRowEventReason_RowMoved`
- `TableRowEventReason_RowsAdded`
- `TableRowEventReason_RowsDeleted`
- `TableRowEventReason_SumColChanged`
- `TableRowEventReason_TypeChanged`

## Constructors

None documented.

## Methods

### `values`

```java
public static TABLE_EVENT_REASON [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TABLE_EVENT_REASON c : TABLE_EVENT_REASON.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TABLE_EVENT_REASON valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static TABLE_EVENT_REASON fromInt(int id)
```

No description documented.

## Source examples

```java
for (TABLE_EVENT_REASON c : TABLE_EVENT_REASON.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TABLE_EVENT_REASON.html`, `TABLE_EVENT_REASON_1.html`
