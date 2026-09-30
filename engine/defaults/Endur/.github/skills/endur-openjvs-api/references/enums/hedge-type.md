# HEDGE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum HEDGE_TYPE extends java.lang.Enum< HEDGE_TYPE >`

No class-level description documented.

## Constants

- `HEDGE_TYPE_EFP`
- `HEDGE_TYPE_FEE`
- `HEDGE_TYPE_FINANCIAL`
- `HEDGE_TYPE_LINEAR`
- `HEDGE_TYPE_NIL`
- `HEDGE_TYPE_OPTION`
- `HEDGE_TYPE_PHYSICAL`
- `HEDGE_TYPE_STORAGE`
- `HEDGE_TYPE_TRIGGER`
- `NUM_HEDGE_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static HEDGE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (HEDGE_TYPE c : HEDGE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static HEDGE_TYPE valueOf(java.lang.String name)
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
public static HEDGE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (HEDGE_TYPE c : HEDGE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `HEDGE_TYPE.html`, `HEDGE_TYPE_1.html`
