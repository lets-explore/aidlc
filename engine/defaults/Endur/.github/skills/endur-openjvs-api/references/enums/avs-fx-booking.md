# AVS_FX_BOOKING

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum AVS_FX_BOOKING extends java.lang.Enum< AVS_FX_BOOKING >`

No class-level description documented.

## Constants

- `AVS_FX_INTERNAL_ERROR`
- `AVS_FX_TABLE_BAD_TRAN_INFO`
- `AVS_FX_TABLE_CREDITRISKFAILURE`
- `AVS_FX_TABLE_CREDITRISKWARNING`
- `AVS_FX_TABLE_EMPTYTABLE`
- `AVS_FX_TABLE_INVALID_AMOUNT`
- `AVS_FX_TABLE_INVALID_DATE`
- `AVS_FX_TABLE_INVALID_EXTERNALBUNIT`
- `AVS_FX_TABLE_INVALID_INTERNALBUNIT`
- `AVS_FX_TABLE_INVALID_INTERNALPORTFOLIO`
- `AVS_FX_TABLE_INVALID_RATE`
- `AVS_FX_TABLE_MISSING_AMOUNT`
- `AVS_FX_TABLE_MISSING_CURRENCY`
- `AVS_FX_TABLE_MISSING_DATE`
- `AVS_FX_TABLE_MISSING_INSTRUMENT`
- `AVS_FX_TABLE_MISSING_INTERNALBUNIT`
- `AVS_FX_TABLE_MISSING_INTERNALPORTFOLIO`
- `AVS_FX_TABLE_MISSING_RATE`
- `AVS_FX_TABLE_MISSING_SWAPENTRY`
- `AVS_FX_TABLE_MISSING_TRANNUMCOL`
- `AVS_FX_TABLE_NO_INSTRUMENT`
- `AVS_FX_TABLE_UNAUTH_INSTRUMENT`
- `AVS_FX_TABLE_UNAUTH_INTERNALBUNIT`
- `AVS_FX_TABLE_UNAUTH_INTERNALPORTFOLIO`
- `AVS_FX_TABLE_UNKNOWNCASHFLOW`

## Constructors

None documented.

## Methods

### `values`

```java
public static AVS_FX_BOOKING [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (AVS_FX_BOOKING c : AVS_FX_BOOKING.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static AVS_FX_BOOKING valueOf(java.lang.String name)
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
public static AVS_FX_BOOKING fromInt(int id)
```

No description documented.

## Source examples

```java
for (AVS_FX_BOOKING c : AVS_FX_BOOKING.values()) System.out.println(c);
```

## Provenance

Embedded pages: `AVS_FX_BOOKING.html`, `AVS_FX_BOOKING_1.html`
