# OLFDOC_OUTPUT_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OLFDOC_OUTPUT_TYPE_ENUM extends java.lang.Enum< OLFDOC_OUTPUT_TYPE_ENUM >`

No class-level description documented.

## Constants

- `OLFDOC_OUTPUT_TYPE_CSV`
- `OLFDOC_OUTPUT_TYPE_HTML`
- `OLFDOC_OUTPUT_TYPE_MS_WORD`
- `OLFDOC_OUTPUT_TYPE_OLX`
- `OLFDOC_OUTPUT_TYPE_PDF`
- `OLFDOC_OUTPUT_TYPE_PLAIN_TEXT`
- `OLFDOC_OUTPUT_TYPE_TELEX`

## Constructors

None documented.

## Methods

### `values`

```java
public static OLFDOC_OUTPUT_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OLFDOC_OUTPUT_TYPE_ENUM c : OLFDOC_OUTPUT_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OLFDOC_OUTPUT_TYPE_ENUM valueOf(java.lang.String name)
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
public static OLFDOC_OUTPUT_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (OLFDOC_OUTPUT_TYPE_ENUM c : OLFDOC_OUTPUT_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OLFDOC_OUTPUT_TYPE_ENUM.html`, `OLFDOC_OUTPUT_TYPE_ENUM_1.html`
