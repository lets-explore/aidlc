# SDR_COLLATERALIZATION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SDR_COLLATERALIZATION_TYPE extends java.lang.Enum< SDR_COLLATERALIZATION_TYPE >`

No class-level description documented.

## Constants

- `SDR_COLLATERALIZATION_TYPE_FULLY_COLLATERALIZED`
- `SDR_COLLATERALIZATION_TYPE_FULLY_NOT_POSTING`
- `SDR_COLLATERALIZATION_TYPE_NONE`
- `SDR_COLLATERALIZATION_TYPE_ONE_WAY_COLLATERALIZED`
- `SDR_COLLATERALIZATION_TYPE_ONE_WAY_NOT_POSTING`
- `SDR_COLLATERALIZATION_TYPE_PARTIALLY`
- `SDR_COLLATERALIZATION_TYPE_PARTIALLY_NOT_POSTING`
- `SDR_COLLATERALIZATION_TYPE_UNCOLLATERALIZED`
- `SDR_COLLATERALIZATION_TYPE_UNKNOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static SDR_COLLATERALIZATION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SDR_COLLATERALIZATION_TYPE c : SDR_COLLATERALIZATION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SDR_COLLATERALIZATION_TYPE valueOf(java.lang.String name)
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
public static SDR_COLLATERALIZATION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (SDR_COLLATERALIZATION_TYPE c : SDR_COLLATERALIZATION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SDR_COLLATERALIZATION_TYPE.html`, `SDR_COLLATERALIZATION_TYPE_1.html`
