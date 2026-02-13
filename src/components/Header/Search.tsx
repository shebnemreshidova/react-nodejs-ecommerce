import { useForm } from "react-hook-form";
import Input from "../common/Input";
import { useDebounce } from "../../hooks/useDebounce";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";

type FormValues = {
  search: string;
};

const Search = () => {
  const navigate = useNavigate();

  const { register, watch, setValue } = useForm<FormValues>({
    defaultValues: { search: "" },
  });
  const [searchParams] = useSearchParams();

  const searchText = watch("search");
  const debouncedSearch = useDebounce(searchText, 400);
  const urlSearch = searchParams.get("search") || "";

  useEffect(() => {
    setValue("search", urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    const trimmed = debouncedSearch.trim();

    if (!trimmed) {
      return;
    }
    navigate(`/products?search=${trimmed}`);
  }, [debouncedSearch]);

  return (
    <div className="w-full">
      <Input
        className="bg-gray-200"
        {...register("search")}
        placeholder="Search products..."
      />
    </div>
  );
};

export default Search;
