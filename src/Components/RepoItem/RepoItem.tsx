import { StarIcon } from '@heroicons/react/24/solid'
import formatNumber from "../../utils/formatNumber";

type Props = {
  name: string;
  description: string;
  username: string;
  avatarUrl: string;
  noOfStars: number;
};

const RepoItem = (props: Props) => {
  return (
    <div className="border-b-2 py-3 px-4">
      <label className="font-bold w-full flex text-lg pb-4">{props.name}</label>
      <label className="flex-wrap">{props.description}</label>
      <div className="w-full flex justify-between py-3">
        <div className="flex justify-center items-center">
          <img
            src={props.avatarUrl || ""}
            className="h-10 w-10"
            alt="profile picture"
          />
          <label className="px-3">{props.username}</label>
        </div>
        {props.noOfStars && (
          <label className="justify-center items-center flex">
            <span className="px-1">
              <StarIcon className="h-5 w-5 text-yellow-500" />
            </span>
            {formatNumber(props.noOfStars)}
          </label>
        )}
      </div>
    </div>
  );
};

export default RepoItem;
