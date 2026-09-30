# EXERCISE_FEE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum EXERCISE_FEE_TYPE extends java.lang.Enum< EXERCISE_FEE_TYPE >`

No class-level description documented.

## Constants

- `EX_FEE_TYPE_FLAT`
- `EX_FEE_TYPE_NONE`
- `EX_FEE_TYPE_RATE_ORIG`
- `EX_FEE_TYPE_RATE_REMAIN`
- `NUM_EX_FEE_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static EXERCISE_FEE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (EXERCISE_FEE_TYPE c : EXERCISE_FEE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static EXERCISE_FEE_TYPE valueOf(java.lang.String name)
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
public static EXERCISE_FEE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (EXERCISE_FEE_TYPE c : EXERCISE_FEE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `EXERCISE_FEE_TYPE.html`, `EXERCISE_FEE_TYPE_1.html`
