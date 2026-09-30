# USER_DEFINED_EXTS_CLASS_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum USER_DEFINED_EXTS_CLASS_TYPE extends java.lang.Enum< USER_DEFINED_EXTS_CLASS_TYPE >`

No class-level description documented.

## Constants

- `NUM_USER_DEF_EXTS_CLASS`
- `UDE_COMPUTED_PRICING_FIELD`
- `UDE_CONST_PRICING_FIELD`
- `UDE_CURVE_CONSTRUCTOR`
- `UDE_CURVE_INTERPOLATOR`
- `UDE_INSTRUMENT_MODEL`
- `UDE_MCVAR_SOURCE`
- `UDE_PAYMENT_CALCULATOR`
- `UDE_PRICING_ENGINE`
- `UDE_RESULT_CALCULATOR`
- `UDE_SCENARIO_TARGET_CONFIG`
- `UDE_SCENARIO_TARGET_MAP`
- `UDE_SCENARIO_TARGET_MOD`
- `UDE_TIME_SERIES_DATA_CFG_INDEX`
- `UDE_TIME_SERIES_DATA_CFG_OTHER`
- `UDE_TIME_SERIES_DATA_CFG_VOL`
- `UDE_VAR_SUMMARY_GROUP`
- `UDE_VARIABLE_PRICING_FIELD`
- `UDE_VOLATILITY_CALCULATOR`

## Constructors

None documented.

## Methods

### `values`

```java
public static USER_DEFINED_EXTS_CLASS_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (USER_DEFINED_EXTS_CLASS_TYPE c : USER_DEFINED_EXTS_CLASS_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static USER_DEFINED_EXTS_CLASS_TYPE valueOf(java.lang.String name)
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
public static USER_DEFINED_EXTS_CLASS_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (USER_DEFINED_EXTS_CLASS_TYPE c : USER_DEFINED_EXTS_CLASS_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `USER_DEFINED_EXTS_CLASS_TYPE.html`, `USER_DEFINED_EXTS_CLASS_TYPE_1.html`
