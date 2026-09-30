# PS_DATA_SOURCE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PS_DATA_SOURCE_ENUM extends java.lang.Enum< PS_DATA_SOURCE_ENUM >`

No class-level description documented.

## Constants

- `NUM_PS_DATA_SOURCE`
- `PS_DATA_SOURCE_ENTITLEMENT`
- `PS_DATA_SOURCE_PIPELINE`
- `PS_DATA_SOURCE_PLANT`
- `PS_DATA_SOURCE_PROPERTY`
- `PS_DATA_SOURCE_VENTURE`
- `PS_DATA_SOURCE_WELLHEAD`
- `PS_DATA_SOURCE_WELLHEAD_CTP`
- `PS_DATA_SOURCE_WELLHEAD_PUMPER`
- `PS_DATA_SOURCE_WELLHEAD_VOLUME`

## Constructors

None documented.

## Methods

### `values`

```java
public static PS_DATA_SOURCE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PS_DATA_SOURCE_ENUM c : PS_DATA_SOURCE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PS_DATA_SOURCE_ENUM valueOf(java.lang.String name)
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
public static PS_DATA_SOURCE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (PS_DATA_SOURCE_ENUM c : PS_DATA_SOURCE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PS_DATA_SOURCE_ENUM.html`, `PS_DATA_SOURCE_ENUM_1.html`
