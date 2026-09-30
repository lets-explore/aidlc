# ChartSeriesDataType

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartSeriesDataType extends java.lang.Enum< ChartSeriesDataType >`

No class-level description documented.

## Constants

- `ChartSeriesDataType_Boolean`
- `ChartSeriesDataType_Byte`
- `ChartSeriesDataType_DateTime`
- `ChartSeriesDataType_Decimal`
- `ChartSeriesDataType_Default`
- `ChartSeriesDataType_Double`
- `ChartSeriesDataType_Int16`
- `ChartSeriesDataType_Int32`
- `ChartSeriesDataType_Int64`
- `ChartSeriesDataType_ODateTime`
- `ChartSeriesDataType_SByte`
- `ChartSeriesDataType_Single`
- `ChartSeriesDataType_String`
- `ChartSeriesDataType_Timespan`
- `ChartSeriesDataType_UInt16`
- `ChartSeriesDataType_UInt32`
- `ChartSeriesDataType_UInt64`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartSeriesDataType [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartSeriesDataType c : ChartSeriesDataType.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartSeriesDataType valueOf(java.lang.String name)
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
public static ChartSeriesDataType fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartSeriesDataType c : ChartSeriesDataType.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartSeriesDataType.html`, `ChartSeriesDataType_1.html`
