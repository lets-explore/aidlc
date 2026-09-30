# PROJECTOR_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PROJECTOR_TYPE extends java.lang.Enum< PROJECTOR_TYPE >`

No class-level description documented.

## Constants

- `CFLOW_PROJECTOR`
- `FACTOR_PROJECTOR`
- `MARGIN_PROJECTOR`
- `NOTNL_PROJECTOR`
- `NUM_PROJECTORS`
- `PRICE_PROJECTOR`
- `RATE_PROJECTOR`

## Constructors

None documented.

## Methods

### `values`

```java
public static PROJECTOR_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PROJECTOR_TYPE c : PROJECTOR_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PROJECTOR_TYPE valueOf(java.lang.String name)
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
public static PROJECTOR_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PROJECTOR_TYPE c : PROJECTOR_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PROJECTOR_TYPE.html`, `PROJECTOR_TYPE_1.html`
