# MTS_CONSTANTS

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_CONSTANTS extends java.lang.Enum< MTS_CONSTANTS >`

No class-level description documented.

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_CONSTANTS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_CONSTANTS c : MTS_CONSTANTS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_CONSTANTS valueOf(java.lang.String name)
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
public static MTS_CONSTANTS fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_CONSTANTS c : MTS_CONSTANTS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_CONSTANTS.html`, `MTS_CONSTANTS_1.html`
