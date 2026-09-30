# FEE_CONVERSION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum FEE_CONVERSION_TYPE extends java.lang.Enum< FEE_CONVERSION_TYPE >`

No class-level description documented.

## Constants

- `FEE_CONVERSION_TYPE_ACTUAL`
- `FEE_CONVERSION_TYPE_DEAL`
- `FEE_CONVERSION_TYPE_FEE`
- `FEE_CONVERSION_TYPE_NONE`
- `NUM_FEE_CONVERSION_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static FEE_CONVERSION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (FEE_CONVERSION_TYPE c : FEE_CONVERSION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static FEE_CONVERSION_TYPE valueOf(java.lang.String name)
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
public static FEE_CONVERSION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (FEE_CONVERSION_TYPE c : FEE_CONVERSION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `FEE_CONVERSION_TYPE.html`, `FEE_CONVERSION_TYPE_1.html`
