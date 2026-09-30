# IDX_UNIT_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_UNIT_TYPE extends java.lang.Enum< IDX_UNIT_TYPE >`

No class-level description documented.

## Constants

- `IDX_UNIT_TYPE_CURRENCY`
- `IDX_UNIT_TYPE_ENERGY`
- `IDX_UNIT_TYPE_LENGTH`
- `IDX_UNIT_TYPE_MASS`
- `IDX_UNIT_TYPE_NONE`
- `IDX_UNIT_TYPE_TIME`
- `IDX_UNIT_TYPE_VOLUME`
- `NUM_UNIT_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_UNIT_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_UNIT_TYPE c : IDX_UNIT_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_UNIT_TYPE valueOf(java.lang.String name)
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
public static IDX_UNIT_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_UNIT_TYPE c : IDX_UNIT_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_UNIT_TYPE.html`, `IDX_UNIT_TYPE_1.html`
