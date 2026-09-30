# DW_EXTRACTION_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DW_EXTRACTION_STATUS extends java.lang.Enum< DW_EXTRACTION_STATUS >`

No class-level description documented.

## Constants

- `DW_EXTRACTION_FAILED`
- `DW_EXTRACTION_FINISHED`
- `DW_EXTRACTION_PURGE_FAILED`
- `DW_EXTRACTION_PURGE_FINISHED`
- `DW_EXTRACTION_PURGE_STARTED`
- `DW_EXTRACTION_STARTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static DW_EXTRACTION_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DW_EXTRACTION_STATUS c : DW_EXTRACTION_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DW_EXTRACTION_STATUS valueOf(java.lang.String name)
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
public static DW_EXTRACTION_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (DW_EXTRACTION_STATUS c : DW_EXTRACTION_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DW_EXTRACTION_STATUS.html`, `DW_EXTRACTION_STATUS_1.html`
