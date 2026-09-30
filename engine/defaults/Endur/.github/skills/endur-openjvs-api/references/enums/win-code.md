# WIN_CODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum WIN_CODE extends java.lang.Enum< WIN_CODE >`

No class-level description documented.

## Constants

- `ASSIGN_WIN_CODE`
- `BUYOUT_WIN_CODE`
- `F_VIEWER_WIN_CODE`
- `FX_TRAN_WIN_CODE`
- `IDX_INPUT_WIN_CODE`
- `MAPPING_WIN_CODE`
- `MKTDATA_WIN_CODE`
- `NOVATION_WIN_CODE`
- `PMATRIX_WIN_CODE`
- `PRICING_WIN_CODE`
- `SCENARIO_WIN_CODE`
- `SENS_WIN_CODE`
- `SPOTFX_WIN_CODE`
- `STATUS_WIN_CODE`

## Constructors

None documented.

## Methods

### `values`

```java
public static WIN_CODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (WIN_CODE c : WIN_CODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static WIN_CODE valueOf(java.lang.String name)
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
public static WIN_CODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (WIN_CODE c : WIN_CODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `WIN_CODE.html`, `WIN_CODE_1.html`
