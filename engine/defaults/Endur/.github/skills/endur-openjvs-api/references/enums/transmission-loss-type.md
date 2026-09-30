# TRANSMISSION_LOSS_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRANSMISSION_LOSS_TYPE extends java.lang.Enum< TRANSMISSION_LOSS_TYPE >`

No class-level description documented.

## Constants

- `TRANSMISSION_LOSS_TYPE_EXTERNAL`
- `TRANSMISSION_LOSS_TYPE_FINANCIAL`
- `TRANSMISSION_LOSS_TYPE_IN_KIND`
- `TRANSMISSION_LOSS_TYPE_INTERNAL`
- `TRANSMISSION_LOSS_TYPE_NONE`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRANSMISSION_LOSS_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRANSMISSION_LOSS_TYPE c : TRANSMISSION_LOSS_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRANSMISSION_LOSS_TYPE valueOf(java.lang.String name)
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
public static TRANSMISSION_LOSS_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRANSMISSION_LOSS_TYPE c : TRANSMISSION_LOSS_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRANSMISSION_LOSS_TYPE.html`, `TRANSMISSION_LOSS_TYPE_1.html`
