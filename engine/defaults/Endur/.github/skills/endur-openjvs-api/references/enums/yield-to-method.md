# YIELD_TO_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum YIELD_TO_METHOD extends java.lang.Enum< YIELD_TO_METHOD >`

No class-level description documented.

## Constants

- `BENCHMARK_COMPOSITE_YIELD`
- `YIELD_TO_CALL`
- `YIELD_TO_MATURITY`
- `YIELD_TO_NEXT`
- `YIELD_TO_NEXT_LEG`
- `YIELD_TO_WAL`
- `YIELD_TO_WORST`

## Constructors

None documented.

## Methods

### `values`

```java
public static YIELD_TO_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (YIELD_TO_METHOD c : YIELD_TO_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static YIELD_TO_METHOD valueOf(java.lang.String name)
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
public static YIELD_TO_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (YIELD_TO_METHOD c : YIELD_TO_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `YIELD_TO_METHOD.html`, `YIELD_TO_METHOD_1.html`
