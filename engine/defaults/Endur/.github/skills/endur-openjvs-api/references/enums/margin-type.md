# MARGIN_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum MARGIN_TYPE extends java.lang.Enum< MARGIN_TYPE >`

No class-level description documented.

## Constants

- `MARGIN_TYPE_DAILY`
- `MARGIN_TYPE_NONE`
- `NUM_MARGIN_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static MARGIN_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MARGIN_TYPE c : MARGIN_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MARGIN_TYPE valueOf(java.lang.String name)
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
public static MARGIN_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (MARGIN_TYPE c : MARGIN_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MARGIN_TYPE.html`, `MARGIN_TYPE_1.html`
