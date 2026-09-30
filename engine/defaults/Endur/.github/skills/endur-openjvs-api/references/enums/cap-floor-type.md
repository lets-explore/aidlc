# CAP_FLOOR_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CAP_FLOOR_TYPE extends java.lang.Enum< CAP_FLOOR_TYPE >`

No class-level description documented.

## Constants

- `CAP_FLOOR_TYPE_INDEXATION`
- `CAP_FLOOR_TYPE_INVALID`
- `CAP_FLOOR_TYPE_NONE`
- `CAP_FLOOR_TYPE_OBSERVATION_PRICE`
- `CAP_FLOOR_TYPE_PAYMENT_VALUE`
- `CAP_FLOOR_TYPE_PERCENTAGE_OF_INITIAL_PRICE`
- `CAP_FLOOR_TYPE_PERIODIC`
- `CAP_FLOOR_TYPE_RANGE_ACCRUAL`

## Constructors

None documented.

## Methods

### `values`

```java
public static CAP_FLOOR_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CAP_FLOOR_TYPE c : CAP_FLOOR_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CAP_FLOOR_TYPE valueOf(java.lang.String name)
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
public static CAP_FLOOR_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (CAP_FLOOR_TYPE c : CAP_FLOOR_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CAP_FLOOR_TYPE.html`, `CAP_FLOOR_TYPE_1.html`
