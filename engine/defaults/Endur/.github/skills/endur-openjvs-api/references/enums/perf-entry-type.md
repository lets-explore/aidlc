# PERF_ENTRY_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PERF_ENTRY_TYPE extends java.lang.Enum< PERF_ENTRY_TYPE >`

No class-level description documented.

## Constants

- `PERF_ENTRY_TYPE_BROKER_FEE`
- `PERF_ENTRY_TYPE_CALL_NOTICE_ACCRUAL`
- `PERF_ENTRY_TYPE_CALL_NOTICE_ADJUSTMENT`
- `PERF_ENTRY_TYPE_CALL_NOTICE_INTEREST`
- `PERF_ENTRY_TYPE_CONTRIB_WITHD`
- `PERF_ENTRY_TYPE_DIVIDEND`
- `PERF_ENTRY_TYPE_GENERAL_FEE`
- `PERF_ENTRY_TYPE_INCOME_EXPENSE`
- `PERF_ENTRY_TYPE_MANAGEMENT_FEE`
- `PERF_ENTRY_TYPE_MARGIN`
- `PERF_ENTRY_TYPE_POSITION_REVERSAL`
- `PERF_ENTRY_TYPE_PROCEEDS`
- `PERF_ENTRY_TYPE_PROCEEDS_REVERSAL`
- `PERF_ENTRY_TYPE_PURCHASE`
- `PERF_ENTRY_TYPE_SALE`
- `PERF_ENTRY_TYPE_TAX`

## Constructors

None documented.

## Methods

### `values`

```java
public static PERF_ENTRY_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PERF_ENTRY_TYPE c : PERF_ENTRY_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PERF_ENTRY_TYPE valueOf(java.lang.String name)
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
public static PERF_ENTRY_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PERF_ENTRY_TYPE c : PERF_ENTRY_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PERF_ENTRY_TYPE.html`, `PERF_ENTRY_TYPE_1.html`
