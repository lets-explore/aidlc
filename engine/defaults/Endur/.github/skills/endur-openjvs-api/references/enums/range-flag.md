# RANGE_FLAG

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RANGE_FLAG extends java.lang.Enum< RANGE_FLAG >`

No class-level description documented.

## Constants

- `ALL_IN_RANGE`
- `ALL_NON_ZERO_IN_RANGE`
- `CURRENT_IN_RANGE`
- `FIRST_IN_RANGE`
- `LAST_IN_RANGE`

## Constructors

None documented.

## Methods

### `values`

```java
public static RANGE_FLAG [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RANGE_FLAG c : RANGE_FLAG.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RANGE_FLAG valueOf(java.lang.String name)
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
public static RANGE_FLAG fromInt(int id)
```

No description documented.

## Source examples

```java
for (RANGE_FLAG c : RANGE_FLAG.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RANGE_FLAG.html`, `RANGE_FLAG_1.html`
