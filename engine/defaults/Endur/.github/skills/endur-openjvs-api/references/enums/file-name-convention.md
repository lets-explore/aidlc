# FILE_NAME_CONVENTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum FILE_NAME_CONVENTION extends java.lang.Enum< FILE_NAME_CONVENTION >`

No class-level description documented.

## Constants

- `FNC_COM_HRLY_BLOTTER_COLS`
- `FNC_DEFAULT_UNITS`
- `FNC_FEES_BLOTTER_COLS`
- `FNC_HEDGES_BLOTTER_COLS`
- `FNC_INPUT_BUTTONS`
- `FNC_LIST_BLOTTER`
- `FNC_LISTING_BUTTONS`
- `FNC_LOC_BLOTTER_COLS`
- `FNC_NONE`
- `FNC_POS_BLOTTER_COLS`
- `FNC_PWR_BLOTTER_COLS`
- `FNC_SHARED_POS_BLOTTER`
- `FNC_STD_BLOTTER_COLS`
- `FNC_TED_FIELDS_PRIMARY`
- `FNC_TED_FIELDS_SECONDARY`
- `FNC_TEMPLATES`

## Constructors

None documented.

## Methods

### `values`

```java
public static FILE_NAME_CONVENTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (FILE_NAME_CONVENTION c : FILE_NAME_CONVENTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static FILE_NAME_CONVENTION valueOf(java.lang.String name)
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
public static FILE_NAME_CONVENTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (FILE_NAME_CONVENTION c : FILE_NAME_CONVENTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `FILE_NAME_CONVENTION.html`, `FILE_NAME_CONVENTION_1.html`
