# PRICE_ADJ_LEVEL

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PRICE_ADJ_LEVEL extends java.lang.Enum< PRICE_ADJ_LEVEL >`

No class-level description documented.

## Constants

- `PRICE_ADJ_LEVEL_DELIVERY`
- `PRICE_ADJ_LEVEL_DELIVERY_TICKET`
- `PRICE_ADJ_LEVEL_PARCEL`
- `PRICE_ADJ_LEVEL_PROFILE`
- `PRICE_ADJ_LEVEL_SCHEDULE`

## Constructors

None documented.

## Methods

### `values`

```java
public static PRICE_ADJ_LEVEL [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PRICE_ADJ_LEVEL c : PRICE_ADJ_LEVEL.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PRICE_ADJ_LEVEL valueOf(java.lang.String name)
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
public static PRICE_ADJ_LEVEL fromInt(int id)
```

No description documented.

## Source examples

```java
for (PRICE_ADJ_LEVEL c : PRICE_ADJ_LEVEL.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PRICE_ADJ_LEVEL.html`, `PRICE_ADJ_LEVEL_1.html`
