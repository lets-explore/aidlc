# ChartRangeOperator

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartRangeOperator extends java.lang.Enum< ChartRangeOperator >`

No class-level description documented.

## Constants

- `ChartRangeOperator_Equal`
- `ChartRangeOperator_Greater_than`
- `ChartRangeOperator_Greater_than_or_equal_to`
- `ChartRangeOperator_Less_than`
- `ChartRangeOperator_Less_than_or_equal_to`
- `ChartRangeOperator_None`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartRangeOperator [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartRangeOperator c : ChartRangeOperator.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartRangeOperator valueOf(java.lang.String name)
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
public static ChartRangeOperator fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartRangeOperator c : ChartRangeOperator.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartRangeOperator.html`, `ChartRangeOperator_1.html`
