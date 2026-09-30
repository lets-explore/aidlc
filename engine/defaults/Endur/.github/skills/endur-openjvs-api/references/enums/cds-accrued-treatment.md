# CDS_ACCRUED_TREATMENT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CDS_ACCRUED_TREATMENT extends java.lang.Enum< CDS_ACCRUED_TREATMENT >`

No class-level description documented.

## Constants

- `CDS_ACCRUED_TREATMENT_NONE`
- `CDS_ACCRUED_TREATMENT_ON_DEFAULT`
- `CDS_ACCRUED_TREATMENT_ON_NEXT`
- `CDS_ACCRUED_TREATMENT_ON_SETTLE`

## Constructors

None documented.

## Methods

### `values`

```java
public static CDS_ACCRUED_TREATMENT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CDS_ACCRUED_TREATMENT c : CDS_ACCRUED_TREATMENT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CDS_ACCRUED_TREATMENT valueOf(java.lang.String name)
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
public static CDS_ACCRUED_TREATMENT fromInt(int id)
```

No description documented.

## Source examples

```java
for (CDS_ACCRUED_TREATMENT c : CDS_ACCRUED_TREATMENT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CDS_ACCRUED_TREATMENT.html`, `CDS_ACCRUED_TREATMENT_1.html`
