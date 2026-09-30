# ChartAggregateType

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartAggregateType extends java.lang.Enum< ChartAggregateType >`

No class-level description documented.

## Constants

- `ChartAggregateType_Average`
- `ChartAggregateType_Count`
- `ChartAggregateType_First`
- `ChartAggregateType_Last`
- `ChartAggregateType_Maximum`
- `ChartAggregateType_Minimum`
- `ChartAggregateType_None`
- `ChartAggregateType_Sum`
- `ChartAggregateType_Value`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartAggregateType [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartAggregateType c : ChartAggregateType.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartAggregateType valueOf(java.lang.String name)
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
public static ChartAggregateType fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartAggregateType c : ChartAggregateType.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartAggregateType.html`, `ChartAggregateType_1.html`
