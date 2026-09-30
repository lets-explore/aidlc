# OC_DATATYPES_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OC_DATATYPES_ENUM extends java.lang.Enum< OC_DATATYPES_ENUM >`

No class-level description documented.

## Constants

- `OC_DATATYPE_ADHOCQUERY`
- `OC_DATATYPE_ANALYSIS`
- `OC_DATATYPE_CURVE`
- `OC_DATATYPE_CUSTOM`
- `OC_DATATYPE_HTML_REPORT`
- `OC_DATATYPE_LIST`
- `OC_DATATYPE_LISTNAME`
- `OC_DATATYPE_PARTYQUERY`
- `OC_DATATYPE_RAW_XML`
- `OC_DATATYPE_REPORT`
- `OC_DATATYPE_TRADEBUILDER`
- `OC_DATATYPE_TRADEBUILDERS`
- `OC_DATATYPE_TRADEQUERY`

## Constructors

None documented.

## Methods

### `values`

```java
public static OC_DATATYPES_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OC_DATATYPES_ENUM c : OC_DATATYPES_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OC_DATATYPES_ENUM valueOf(java.lang.String name)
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
public static OC_DATATYPES_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (OC_DATATYPES_ENUM c : OC_DATATYPES_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OC_DATATYPES_ENUM.html`, `OC_DATATYPES_ENUM_1.html`
