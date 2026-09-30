# MTS_BAI_STD_TYPE_CODES_ENUM

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_BAI_STD_TYPE_CODES_ENUM extends java.lang.Enum< MTS_BAI_STD_TYPE_CODES_ENUM >`

No class-level description documented.

## Constants

- `MTS_BAI_STD_CODES_0`
- `MTS_BAI_STD_CODES_100`
- `MTS_BAI_STD_CODES_1000`
- `MTS_BAI_STD_CODES_399`
- `MTS_BAI_STD_CODES_400`
- `MTS_BAI_STD_CODES_699`
- `MTS_BAI_STD_CODES_700`
- `MTS_BAI_STD_CODES_890`
- `MTS_BAI_STD_CODES_900`
- `MTS_BAI_STD_CODES_920`
- `MTS_BAI_STD_CODES_960`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_BAI_STD_TYPE_CODES_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_BAI_STD_TYPE_CODES_ENUM c : MTS_BAI_STD_TYPE_CODES_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_BAI_STD_TYPE_CODES_ENUM valueOf(java.lang.String name)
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

Gets the integer representation of the enumeration

**Returns:** The integer value

### `jvsValue`

```java
public final int jvsValue()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `fromInt`

```java
public static MTS_BAI_STD_TYPE_CODES_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_BAI_STD_TYPE_CODES_ENUM c : MTS_BAI_STD_TYPE_CODES_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_BAI_STD_TYPE_CODES_ENUM.html`, `MTS_BAI_STD_TYPE_CODES_ENUM_1.html`
