# INDEXATION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INDEXATION_TYPE extends java.lang.Enum< INDEXATION_TYPE >`

No class-level description documented.

## Constants

- `INDEXATION_TYPE_AUSTRALIAN_ANNUITY`
- `INDEXATION_TYPE_AUSTRALIAN_INFLATION`
- `INDEXATION_TYPE_BASE_INDEX`
- `INDEXATION_TYPE_BASE_INDEX_ANNUITY`
- `INDEXATION_TYPE_BASE_INDEX_NEXT_PAYMENT`
- `INDEXATION_TYPE_COMPOUND_GROWTH`
- `INDEXATION_TYPE_CURRENT_PERIOD`
- `INDEXATION_TYPE_DEFAULT`

## Constructors

None documented.

## Methods

### `values`

```java
public static INDEXATION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INDEXATION_TYPE c : INDEXATION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INDEXATION_TYPE valueOf(java.lang.String name)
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
public static INDEXATION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (INDEXATION_TYPE c : INDEXATION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INDEXATION_TYPE.html`, `INDEXATION_TYPE_1.html`
